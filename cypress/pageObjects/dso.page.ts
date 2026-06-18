export class DsoPage {
    getDsoPanel() {
        return cy.get('#chakra-modal-dso-modal-v2');
    }

    getDsoPanelHeading() {
        return cy.get('[qa-id="dso-modal-title"]');
    }

    getAddNewDateRangeIcon() {
        return cy.get('[qa-id="copy-override-date-range-button"]');
    }

    getNewFinalPrice() {
        return cy.get('[qa-id="dso-price"]');
    }

    getAddButton() {
        return cy.get('[qa-id="add-dso"]');
    }

    getConfirmDateSpecificOverridePopup() {
        return cy.get('[qa-id="dso-warning-modal-title"]');
    }

    getUpdateValueButton() {
        return cy.get('[qa-id="dso-override-confirmation-update-button"]');
    }

    getCancelButton() {
        return cy.get('[qa-id="dso-modal-cancel-btn"]');
    }

    getErrorMessage() {
        return cy.get('[qa-id="dso-price-error"]');
    }

    getCalendarPanelIcon() {
        return cy.get('[qa-id="dso-modal-date-range-picker" ] [qa-id="date-picker-default-range"]')
    }

    getStartDateLabel() {
        return cy.contains('#date-picker-calendar-start > p.chakra-text', 'Start Date');
    }
    getCalendarPanel() {
        return cy.get('.react-datepicker').filter(':visible').first();
    }

    getUpdateButton() {
        return cy.get('[qa-id="update-dso"]');
    }
}
