// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'
import 'cypress-real-events'

// Import mochawesome context helper
import addContext from 'mochawesome/addContext';

// Ignore uncaught exceptions originating from the application code
Cypress.on('uncaught:exception', (err, runnable) => {
  // Returning false here prevents Cypress from failing the test
  return false;
});

Cypress.on('test:after:run', (test, runnable) => {
  if (test.state === 'failed') {
    const specName = Cypress.spec.name;
    
    let screenshotName = '';
    
    const parents = [];
    let current = runnable.parent;
    while (current && current.title) {
      parents.unshift(current.title);
      current = current.parent;
    }
    
    if (parents.length > 0) {
      screenshotName += parents.join(' -- ') + ' -- ';
    }
    screenshotName += test.title;
    
    screenshotName = screenshotName.replace(/[:\/\\*?"<>|]/g, '');
    
    const screenshotUrl = `../screenshots/${specName}/${screenshotName} (failed).png`;
    addContext({ test }, screenshotUrl);
  }
});