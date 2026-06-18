import { MultiCalendarPage } from "../pageObjects/multicalendar.page";

export class MultiCalendarPageUtils {
  public readonly multiCalendarPage: MultiCalendarPage;
  static multiCalendarPage: any;

  constructor() {
    this.multiCalendarPage = new MultiCalendarPage();
  }

  /**
 * 
 * @param cabinId 
 * @param date 
 */

  searchForListing(listingId: string) {
    this.multiCalendarPage.getSearchForListingsTextbox().click().clear().type(listingId);
    this.multiCalendarPage.getOnlyOneListing(listingId).should('have.length', 1);
  }

  /**
  * Selects a custom date range for DSO override by clicking on start and end date cells.
  * 
  * @param {string} startDate - The start date in YYYY-MM-DD format
  * @param {string} endDate - The end date in YYYY-MM-DD format
  */


  public selectCustomDatesByDragDrop(
    startDate: string,
    endDate: string
  ): void {
    this.multiCalendarPage
      .getStartDateField(startDate)
      .realMouseDown();

    this.multiCalendarPage
      .getEndDateField(endDate)
      .realHover();

    this.multiCalendarPage
      .getEndDateField(endDate)
      .realMouseUp();
  }

  public clearOverridesIfPresent(listingId: string): void {

    cy.intercept(
      'POST',
      'https://app.pricelabs.co/api/remove_custom_pricing'
    ).as('deleteOverride');

    this.searchForListing(listingId);

    this.multiCalendarPage
      .getThreeDotsOfListing(listingId)
      .click();

    this.multiCalendarPage
      .getViewOverrides(listingId)
      .click();

    this.multiCalendarPage
      .getViewOverridesDsoPanel()
      .should('be.visible');

    cy.contains(
      '[qa-id="update-remove-to-child-mc"]',
      'Listing Level Overrides'
    ).then(($section) => {

      const hasNoOverrides = $section
        .parent()
        .text()
        .includes('No Date Specific Overrides');

      if (hasNoOverrides) {

        cy.log('No overrides found');

        this.multiCalendarPage
          .getCloseDsoPanel()
          .click();

        return;
      }

      const removeOverrides = () => {

        cy.get('body').then(($body) => {

          const deleteButtons = $body.find(
            '[qa-id^="delete-override-view-"]'
          );

          if (deleteButtons.length === 0) {

            cy.log('All overrides removed');

            this.multiCalendarPage
              .getCloseDsoPanel()
              .click();

            return;
          }

          this.multiCalendarPage
            .getOverrideRow()
            .first()
            .realHover();

          cy.wrap(deleteButtons.first())
            .click({ force: true });

          cy.wait('@deleteOverride')
            .its('response.statusCode')
            .should('eq', 200);
          cy.wait(20000)
          removeOverrides();
        });
      };

      removeOverrides();
    });
  }
  /**
   * Selects a single date for DSO override by clicking on the date cell.
   * @param dateString 
   */
  selectCustomSingleDso(dateString: string) {
    this.multiCalendarPage.clickCell(dateString);
  }

  /**
   * Validates the selected date range for DSO override by checking the UI cell.
   * @param fromDate - The start date of the range (YYYY-MM-DD format)
   * @param toDate - The end date of the range (YYYY-MM-DD format)
   */
  validateTheSelectedDateRange(fromDate: string, toDate: string) {
    const startDate = new Date(fromDate);
    const endDate = new Date(toDate);
    const currentDate = new Date();

    // Adjust start date if it's in the past
    if (startDate < currentDate) {
      startDate.setDate(currentDate.getDate() + 1);
    }

    let date = new Date(startDate.getTime());
    while (date <= endDate) {
      const formattedDate = date.toISOString().split('T')[0];
      this.multiCalendarPage.verifyCellIsSelected(formattedDate);
      date.setDate(date.getDate() + 1);
    }
  }


}