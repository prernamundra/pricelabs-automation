import { LoginPage } from '../pageObjects/login.page';
const loginPage = new LoginPage();

// TypeScript declarations for global Cypress commands
declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to perform UI login.
       * @example cy.login()
       */
      login(email?: string, password?: string): Chainable<void>;
    }
  }
}

// Custom Login Command utilizing LoginPage Page Object
Cypress.Commands.add('login', (email?: string, password?: string) => {
  cy.env(['user_email', 'user_password']).then((env) => {
    const finalEmail = email || env.user_email;
    const finalPassword = password || env.user_password;

    cy.log(`Logging in as ${finalEmail}`);
    loginPage.visit();
    loginPage.getEmailInput().should("be.visible").clear().type(finalEmail);
    loginPage.getPasswordInput().should("be.visible").clear().type(finalPassword);
    loginPage.getSubmitButton().click();

    // Assert successful redirection
    cy.url().should("include", "/multicalendar");
    loginPage.getDashboardLogo().should("be.visible");
  });
});
