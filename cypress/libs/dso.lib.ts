import { DsoPage } from "../pageObjects/dso.page";

export class DsoUtils {
  public readonly dsoPage: DsoPage;

  constructor() {
    this.dsoPage = new DsoPage();
  }

  /**
 * Selects a custom single date for DSO override by entering the date in the date field.
 * 
 * @param {string} date - The date in YYYY-MM-DD format
 */
  public setSingleDso(
    date: string
  ): void {

    this.dsoPage.getCalendarPanel().find(`[aria-label="${date}"]`).click({ force: true });
    cy.wait(2000);
    this.dsoPage.getCalendarPanel().find(`[aria-label="${date}"]`).click({ force: true });
  }

  /**
   * Calculates the end date string (in YYYY-MM-DD format) by adding a specified number of days
   * to a given start date (defaults to today).
   * 
   * @param {string | Date} startDate - The baseline starting date (defaults to today)
   * @param {number} daysOffset - The number of days to add to the start date (defaults to 1 for tomorrow)
   * @returns {string} The calculated end date string in YYYY-MM-DD format
   */
  public calculateEndDate(
    startDate: string | Date = new Date(),
    daysOffset: number = 1
  ): string {
    const date = startDate instanceof Date
      ? new Date(startDate.getTime())
      : new Date(startDate);

    date.setDate(date.getDate() + daysOffset);
    return date.toISOString().split("T")[0];
  }

  /**
   * Validates that the DSO value entered in the UI matches the expected value.
   * Asserts that the final price input field displays the correct value.
   * 
   * @param {string} value - The expected DSO value to validate
   */
  public validateTheDsoValue(
    value: string
  ): void {
    // Get the final price input field and assert its value
    this.dsoPage.getNewFinalPrice().invoke('val').then((actualValue) => {
      // Assert that the actual value matches the expected value
      expect(actualValue).to.equal(value);
    });
  }
  
  /**
   * Validates that the DSO panel is visible and displays the correct heading.
   * Asserts that the "Date Specific Overrides" heading is present.
   */
  public validateTheDsoPanel(): void {
    // Get the DSO panel and assert its visibility
    this.dsoPage.getDsoPanel().should('be.visible');

    // Get the DSO panel heading and assert its text
    this.dsoPage.getDsoPanelHeading().should('have.text', 'Date Specific Overrides');
  }

  /**
   * Clicks the "Add" button in the DSO override panel.
   * Verifies that the button is visible before clicking.
   */
  public clickAddButton(): void {
    // Get the add button and assert its visibility
    this.dsoPage.getAddButton().should('be.visible');

    // Click the add button
    this.dsoPage.getAddButton().click();
  }

  /**
   * Clicks the "Update Value" button in the DSO override confirmation popup.
   * Verifies that the button is visible before clicking.
   */
  public clickUpdateValueButton(): void {
    // Get the update value button and assert its visibility
    this.dsoPage.getUpdateValueButton().should('be.visible');

    // Click the update value button
    this.dsoPage.getUpdateValueButton().click();
  }

  /**
   * Validates the error message displayed in the DSO override panel.
   * Asserts that the error message is visible and contains the expected text.
   * 
   * @param {string} expectedErrorMessage - The expected error message text
   */
  public validateTheErrorMessage(
    expectedErrorMessage: string
  ): void {
    // Get the error message element and assert its visibility
    this.dsoPage.getErrorMessage().should('be.visible');

    // Assert that the error message contains the expected text
    this.dsoPage.getErrorMessage().should('contain', expectedErrorMessage);
  }

  /**
   * 
   * @param startDate 
   * @param endDate 
   */
  public addOverrideToADateRange(
    startDate: string,
    endDate: string
  ): void {
    this.setSingleDso(startDate);
    this.dsoPage.getAddNewDateRangeIcon().click();
    this.dsoPage.getStartDateLabel().click();
    this.setSingleDso(endDate);
  }
}
