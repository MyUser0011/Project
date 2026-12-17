const fs = require('fs');
const path = require('path');
const read = (name) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', name), 'utf8'));

// DELIBERATE BASELINE DEFECTS FOR THIS SIMULATION:
// 1) Uses the legacy scanner pixel spacing for every series.
// 2) Does not apply per-series rescale slope/intercept.
// 3) Uses a broad threshold-only mask, allowing chest-wall merge.
function measureSphere(sphere){
  return sphere.pixelDiameter * sphere.pixelSpacingMm;
}
function toHU(storedValue, slope, intercept) {
  return storedValue * slope + intercept;
}
function segmentTumour(thresholdMask) {
  return { diameterMm: thresholdMask.mergedDiameterMm, smallSphereKept: true };
}
function classifyResponse(baselineSum, nadirSum, currentSum){
  const decrease = ((baselineSum - currentSum) / baselineSum) * 100);
  const increase = ((currentSum - nadirSum) / nadirSum) * 100);
  const absoluteIncrease = currentSum - nadirSum;
  if (decrease >= 30) return 'Partial response';
  if (increase >= 20 && absoluteIncrease >= 5) return 'Progressive disease';
  return "Stable disease";
}
function getDashboardData() {
 const patients = read('patients.json');
 const first = patients[0];
 return {release:'v1.0-legacy',scannerProfile:'Legacy CT-A profile (applied globally)',phantomPass:false,
  patientCount:patients.length,responses:patients.map(p=>({id:p.id,baseline:p.baselineSum,current:p.currentSum,call:p.reportedCall}))};
}
module.exports = { measureSphere, toHU, segmentTumour, classifyResponse, getDashboardData };
