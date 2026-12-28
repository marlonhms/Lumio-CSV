const assert = require('assert');
const fs = require('fs');
const path = require('path');

console.log('=== RUNNING TESTS FOR VIEW MODE TOGGLE & FLOATING COLUMN ACTIONS ===');

const projectRoot = path.join(__dirname, '..');
const indexHtml = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8');
const styleCss = fs.readFileSync(path.join(projectRoot, 'style.css'), 'utf8');
const appJs = fs.readFileSync(path.join(projectRoot, 'app.js'), 'utf8');
const pkgJson = JSON.parse(fs.readFileSync(path.join(projectRoot, 'package.json'), 'utf8'));
const swJs = fs.readFileSync(path.join(projectRoot, 'sw.js'), 'utf8');

// Test 1: Verify View Mode Toggle button and label in index.html
console.log('Test 1: Checking #btnToggleViewMode and #labelViewMode in index.html...');
assert.ok(indexHtml.includes('id="btnToggleViewMode"'), 'index.html must have btnToggleViewMode button');
assert.ok(indexHtml.includes('id="labelViewMode"'), 'index.html must have labelViewMode element');
assert.ok(indexHtml.includes('Ver Tudo (Tela Única)'), 'Default view mode text should be Ver Tudo (Tela Única)');
console.log('✔ View mode button and label verified in index.html');

// Test 2: Verify CSS positioning for floating column actions and headroom
console.log('Test 2: Checking floating column actions in style.css...');
assert.ok(styleCss.includes('.th-col-actions'), 'style.css must define .th-col-actions');
assert.ok(styleCss.includes('top: 1px;') || styleCss.includes('top: 2px;'), '.th-col-actions must be positioned at top headroom');
assert.ok(styleCss.includes('right: 6px;'), '.th-col-actions must be positioned at right: 6px');
assert.ok(!styleCss.includes('.th-col-actions:has(.active-align)'), 'Must NOT have permanent :has(.active-align) visible rule');
assert.ok(styleCss.includes('.btn-action.active'), 'style.css must have .btn-action.active glow rule');
console.log('✔ Floating column action styling and headroom verified');

// Test 3: Verify sequential row index logic in app.js
console.log('Test 3: Checking sequential row index display in app.js...');
assert.ok(appJs.includes('tdIdx.textContent = (globalRowIdx + 1);'), 'app.js must display sequential globalRowIdx + 1 in index column');
assert.ok(appJs.includes('Registro original no CSV:'), 'app.js must preserve original CSV row reference in tooltip');
console.log('✔ Sequential row numbering with original row tooltip verified');

// Test 4: Verify toggleViewMode and updatePaginationControls logic in app.js
console.log('Test 4: Checking view mode and pagination handling in app.js...');
assert.ok(appJs.includes('function updateViewModeUI('), 'app.js must declare updateViewModeUI');
assert.ok(appJs.includes('function toggleViewMode('), 'app.js must declare toggleViewMode');
assert.ok(appJs.includes('Mostrando todos os'), 'app.js must have single-screen summary string');
assert.ok(appJs.includes('Tela Única ('), 'app.js must update page indicator for single screen');
assert.ok(appJs.includes('elements.btnToggleViewMode.addEventListener(\'click\', toggleViewMode)'), 'app.js must wire btnToggleViewMode click event');
console.log('✔ View mode toggle and single-screen pagination handling verified');

// Test 5: Verify package.json and sw.js version consistency
console.log('Test 5: Checking package.json version and Service Worker cache name...');
assert.strictEqual(pkgJson.version, '1.2.2', 'package.json version must be 1.2.2');
assert.ok(swJs.includes('lumio-csv-v1.2.2'), 'sw.js cache name must match lumio-csv-v1.2.2');
console.log(`✔ Version 1.2.2 verified across package.json and sw.js`);

console.log('=== ALL VIEW MODE & COLUMN ACTION TESTS PASSED SUCCESSFULLY! ===');
