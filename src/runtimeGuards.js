const presets = {
  balanced: {
    previewDefaultRows: 30,
    previewMaxRows: 300,
    aiPreviewRows: 20,
    exportMaxRows: 5000,
    queryTimeoutMs: 10000,
  },
  conservative: {
    previewDefaultRows: 20,
    previewMaxRows: 150,
    aiPreviewRows: 10,
    exportMaxRows: 2500,
    queryTimeoutMs: 7000,
  },
  performance: {
    previewDefaultRows: 50,
    previewMaxRows: 600,
    aiPreviewRows: 30,
    exportMaxRows: 10000,
    queryTimeoutMs: 15000,
  },
};

function normalizeRuntimeGuards(input = {}) {
  const base = { ...presets.balanced, ...input };
  return {
    previewDefaultRows: clampInt(base.previewDefaultRows, 1, 1000),
    previewMaxRows: clampInt(base.previewMaxRows, 10, 2000),
    aiPreviewRows: clampInt(base.aiPreviewRows, 1, 200),
    exportMaxRows: clampInt(base.exportMaxRows, 100, 50000),
    queryTimeoutMs: clampInt(base.queryTimeoutMs, 1000, 60000),
  };
}

function clampInt(value, min, max) {
  const n = Number.isFinite(Number(value)) ? Math.trunc(Number(value)) : min;
  return Math.min(max, Math.max(min, n));
}

function applyPreset(name) {
  return normalizeRuntimeGuards(presets[name] || presets.balanced);
}

module.exports = { presets, normalizeRuntimeGuards, applyPreset };
