export class MultiCalendarPage {
    getSearchForListingsTextbox() {
        return cy.get('[qa-id="search-input"]');
    }

    getThreeDotsOfListing(listingId: string) {
        return cy.get(`[qa-id="listing-ellipses-${listingId}"]`);
    }

    getOptionMenuItem(listingId: string) {
        return cy.get(`[qa-id="sync_now-${listingId}"]`).parent();
    }

    getAddOverridesOption(listingId: string) {
        return cy.get(`[qa-id="dso-add-${listingId}"]`);
    }

    getViewOverrides(listingId: string) {
        return cy.get(`[qa-id="dso-view-${listingId}"]`);
    }

    getDsoPanel() {
        return cy.get('#chakra-modal-dso-modal-v2');
    }

    getViewOverridesDsoPanel() {
        return cy.get('.chakra-modal__content-container');
    }

    clickCell(dateString: string) {
        cy.get(`.react-datepicker__day--${dateString}`).click();
    }

    verifyCellIsSelected(dateString: string) {
        cy.get(`.react-datepicker__day--${dateString}`).should('have.attr', 'aria-selected', 'true');
    }

    verifyDsoValueInCell(listingId: string, value: string) {
        cy.get(`[qa-id="dso-band-text-${listingId}"]`).contains(`Price: ${value} % change on recommended price`);
    }

    getMcNewDsoValue(listingId: string, value: string) {
        return cy.get('.mc-dso-band').first();
    }

    getStartDateField(startDate: string) {
        return cy.get(`[qa-id="mc-date-header-${startDate}"]`);
    }

    getEndDateField(endDate: string) {
        return cy.get(`[qa-id="mc-date-header-${endDate}"]`);
    }

    getOnlyOneListing(listingId: string) {
        return cy.get(`[qa-id="mc-sync-toggle-${listingId}"]`);
    }

    getSaveAndRefreshButton(listingId: string) {
        return cy.get(`#save-${listingId}___vrm`)
    }

    getCloseDsoPanel() {
        return cy.get('[qa-id="dso-view-modal-close-button"]');
    }
    getDeleteOverrideBtn() {
        return cy.get('[qa-id^="delete-override-view-"]');
    }
    getNoOverridesFoundMessage() {
        return cy.get('[qa-id="dso-no-overrides-message"]');
    }

    getOverrideRow() {
        return cy.contains(
            '[qa-id="update-remove-to-child-mc"]',
            'Listing Level Overrides'
        ).parent().find('tr');
    }

}
