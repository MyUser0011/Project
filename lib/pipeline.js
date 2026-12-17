const fs = require('fs');
const path = require('path');
const read = (name) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', name), 'utf8'));

// DELIBERATE BASELINE DEFECTS FOR THIS SIMULATION:
// 1) Uses the legacy scanner pixel spacing for every series.
// 2) Does not apply per-series rescale slope/intercept.
// 3) Uses a broad threshold-only mask, allowing chest-wall merge.
const LEGACY_PIXEL_SPACING = 0.80;
function measureSphere(trueDiameterMm, pixelDiameter) {
  return pixelDiameter * LEGACY_PIXEL_SPACING;
}
function toHU(storedValue) {
  return storedValue; // Incorrectly assumes stored values are already HU.
}
function segmentTumour(thresholdMask) {
  return { diameterMm: thresholdMask.mergedDiameterMm, smallSphereKept: true };
}
function classifyResponse(baselineSum, nadirSum, currentSum) {
  const change = ((baselineSum - currentSum) / baselineSum) * 100;
  if (change >= 30) return 'Partial response';
  if (change <= -20) return 'Progressive disease';
  return 'Stable disease';
}
function getDashboardData() {
 const patients = read('patients.json');
 const first = patients[0];
 return {release:'v1.0-legacy',scannerProfile:'Legacy CT-A profile (applied globally)',phantomPass:false,
  patientCount:patients.length,responses:patients.map(p=>({id:p.id,baseline:p.baselineSum,current:p.currentSum,call:p.reportedCall}))};
}
module.exports = { measureSphere, toHU, segmentTumour, classifyResponse, getDashboardData };
