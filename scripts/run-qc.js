const { measureSphere, toHU, segmentTumour, classifyResponse } = require('../lib/pipeline');
const fs = require('fs');
const path = require('path');
const phantom = JSON.parse(fs.readFileSync(path.join(__dirname,'..','data','phantoms.json')));
const cases = JSON.parse(fs.readFileSync(path.join(__dirname,'..','data','patient_measurements.json')));
console.log('CT_TRIAL_QC_START release=v1.0-legacy');
let failed = 0;
for (const s of phantom.spheres) {
 const measured = measureSphere(s.trueDiameterMm, s.pixelDiameter);
 const error = Math.abs(measured-s.trueDiameterMm);
 const pass = error <= 1;
 if(!pass) failed++;
 console.log(`PHANTOM ${s.scanner} ${s.seriesId} true=${s.trueDiameterMm.toFixed(1)}mm measured=${measured.toFixed(2)}mm abs_error=${error.toFixed(2)}mm ${pass?'PASS':'FAIL'}`);
}
for (const s of phantom.huSamples) {
 const hu = toHU(s.storedValue);
 const pass = Math.abs(hu-s.expectedHU)<=5;
 if(!pass) failed++;
 console.log(`HU ${s.scanner} ${s.seriesId} stored=${s.storedValue} measured=${hu} expected=${s.expectedHU} ${pass?'PASS':'FAIL'}`);
}
for (const c of cases) {
 const seg = segmentTumour(c.thresholdMask);
 console.log(`SEGMENT ${c.patientId} expected=24.0mm measured=${seg.diameterMm.toFixed(1)}mm smallSphere=${seg.smallSphereKept?'KEPT':'LOST'}`);
 const call = classifyResponse(c.baselineSum,c.nadirSum,c.currentSum);
 console.log(`RECIST ${c.patientId} baseline=${c.baselineSum} nadir=${c.nadirSum} current=${c.currentSum} reported=${c.reportedCall} calculated=${call}`);
}
console.log(`CT_TRIAL_QC_SUMMARY failed_checks=${failed} status=${failed===0?'PASS':'FAIL'}`);
if(failed>0) process.exitCode=1;
