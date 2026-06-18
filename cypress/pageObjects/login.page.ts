export class LoginPage {
    visit() {
        cy.visit("/signin");
    }

    getEmailInput() {
        return cy.get("#user_email");
    }

    getPasswordInput() {
        return cy.get("#password-field");
    }

    getSubmitButton() {
        return cy.get('input[type="submit"]');
    }
    getDashboardLogo() {
        return cy.get("[qa-id='landing page link']")
    }
}
