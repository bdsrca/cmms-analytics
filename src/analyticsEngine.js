const data = require('../data/sample-maintenance-data.json');

function isOpen(wo) {
  return wo.status !== 'closed';
}

function isOverdue(wo, today = '2026-05-15') {
  return isOpen(wo) && wo.dueDate && wo.dueDate < today;
}

function openWorkOrdersByBuilding(workOrders = data.workOrders) {
  return Object.values(workOrders.filter(isOpen).reduce((acc, wo) => {
    const key = wo.building || 'Unassigned';
    acc[key] = acc[key] || { building: key, open: 0, urgent: 0, overdue: 0 };
    acc[key].open += 1;
    if (wo.priority === 'urgent') acc[key].urgent += 1;
    if (isOverdue(wo)) acc[key].overdue += 1;
    return acc;
  }, {})).sort((a, b) => b.open - a.open || a.building.localeCompare(b.building));
}

function backlogSummary(workOrders = data.workOrders) {
  const open = workOrders.filter(isOpen);
  return {
    open: open.length,
    overdue: open.filter((wo) => isOverdue(wo)).length,
    urgent: open.filter((wo) => wo.priority === 'urgent').length,
    totalCostOpen: open.reduce((sum, wo) => sum + (Number(wo.cost) || 0), 0),
  };
}

function inventoryRisk(inventory = data.inventory) {
  return inventory.map((part) => ({
    ...part,
    valueOnHand: part.qty * part.unitCost,
    belowMin: part.qty <= part.minQty,
    stockout: part.qty === 0,
  })).filter((part) => part.belowMin).sort((a, b) => a.qty - b.qty || a.sku.localeCompare(b.sku));
}

function equipmentOpenWork(workOrders = data.workOrders, equipment = data.equipment) {
  const counts = workOrders.filter(isOpen).reduce((acc, wo) => {
    if (!wo.equipmentId) return acc;
    acc[wo.equipmentId] = (acc[wo.equipmentId] || 0) + 1;
    return acc;
  }, {});
  return equipment.map((asset) => ({
    ...asset,
    openWorkOrders: counts[asset.id] || 0,
  })).filter((asset) => asset.openWorkOrders > 0).sort((a, b) => b.openWorkOrders - a.openWorkOrders);
}

function dashboardPayload() {
  const backlog = backlogSummary();
  const stock = inventoryRisk();
  const assets = equipmentOpenWork();
  return {
    generatedAt: '2026-05-15T12:00:00Z',
    cards: [
      { label: 'Open work orders', value: backlog.open },
      { label: 'Overdue work orders', value: backlog.overdue },
      { label: 'Parts below minimum', value: stock.length },
      { label: 'Assets with open work', value: assets.length },
    ],
    charts: {
      openByBuilding: openWorkOrdersByBuilding(),
      inventoryRisk: stock.map((part) => ({ sku: part.sku, qty: part.qty, minQty: part.minQty })),
    },
  };
}

module.exports = { openWorkOrdersByBuilding, backlogSummary, inventoryRisk, equipmentOpenWork, dashboardPayload };
