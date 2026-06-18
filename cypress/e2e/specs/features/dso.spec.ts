import { DsoUtils } from "../../../libs/dso.lib";
import { MultiCalendarPageUtils } from "../../../libs/multicalendar.lib";
import { type MultiCalendar } from '../../../fixtures/multiCalendar/multi_calendar.interface';
import { type Dso } from "../../../fixtures/dso/dso.interface";

let multiCalendarInput: MultiCalendar;
let dsoInput: Dso;
const multiCalendarPageUtils = new MultiCalendarPageUtils();
const multiCalendarPage = multiCalendarPageUtils.multiCalendarPage;
const dsoUtils = new DsoUtils();
const dsoPage = dsoUtils.dsoPage;

before(() => {
    cy.fixture<MultiCalendar>('multiCalendar/multi_calendar').then((testdata) => {
        multiCalendarInput = testdata;
    });
    cy.fixture<Dso>('dso/dso').then((testdata) => {
        dsoInput = testdata;
    });
});
beforeEach(() => {
    cy.login();
    // clear all overrides before each test case
    multiCalendarPageUtils.clearOverridesIfPresent(multiCalendarInput.listingId);
    cy.intercept(
        "POST",
        `https://app.pricelabs.co/api/add_custom_pricing`
    ).as("save_dso");

    cy.intercept(
        "POST",
        `https://app.pricelabs.co/api/add_bulk_custom_pricing`
    ).as("bulk_dso");
});

afterEach(() => {
    // clear all overrides after each test case
    multiCalendarPageUtils.clearOverridesIfPresent(multiCalendarInput.listingId);
});


context("test cases for adding single date dso", () => {
    it("add DSO values for a single date and verify save persistence", () => {
        multiCalendarPage.getThreeDotsOfListing(multiCalendarInput.listingId).click();
        multiCalendarPage.getOptionMenuItem(multiCalendarInput.listingId).should('be.visible').and('contain', 'Add Overrides')
        multiCalendarPage.getAddOverridesOption(multiCalendarInput.listingId).click();
        dsoPage.getDsoPanel().should('be.visible');
        dsoPage.getDsoPanelHeading().should('have.text', 'Date Specific Overrides');
        dsoPage.getCalendarPanelIcon().click({ force: true });
        // select single date for dso override
        dsoUtils.setSingleDso(dsoInput.date1);
        // enter the dso value
        dsoPage.getNewFinalPrice().click();
        dsoPage.getNewFinalPrice().clear();
        dsoPage.getNewFinalPrice().type(dsoInput.value1);
        dsoPage.getAddButton().click();
        cy.wait("@save_dso").then((interception) => {
            expect(interception.response.statusCode).to.equal(200);
        });
        // verify the dso value is saved in the cell
        multiCalendarPage.verifyDsoValueInCell(multiCalendarInput.listingId, dsoInput.value1);
    });
});

context("test cases for bulk date range dso update", () => {
    it("bulk update for a date range and verify save persistence.", () => {
        multiCalendarPage.getThreeDotsOfListing(multiCalendarInput.listingId).click();
        multiCalendarPage.getOptionMenuItem(multiCalendarInput.listingId).should('be.visible').and('contain', 'Add Overrides')
        multiCalendarPage.getAddOverridesOption(multiCalendarInput.listingId).click();
        dsoPage.getDsoPanel().should('be.visible');
        dsoPage.getDsoPanelHeading().should('have.text', 'Date Specific Overrides');
        dsoPage.getCalendarPanelIcon().click({ force: true });

        // set override for a date range
        dsoUtils.addOverrideToADateRange(dsoInput.date1, dsoInput.date2);
        dsoPage.getNewFinalPrice().click();
        dsoPage.getNewFinalPrice().type(dsoInput.value2);
        dsoPage.getAddButton().click();
        cy.wait("@save_dso").then((interception) => {
            expect(interception.response.statusCode).to.equal(200);
        });
        multiCalendarPage.verifyDsoValueInCell(multiCalendarInput.listingId, dsoInput.value2);

        // update the dso value for that date range
        multiCalendarPage.getMcNewDsoValue(multiCalendarInput.listingId, dsoInput.value2).should('be.visible').click();
        dsoPage.getNewFinalPrice().click();
        dsoPage.getNewFinalPrice().clear();
        dsoPage.getNewFinalPrice().type(dsoInput.value3);
        dsoPage.getUpdateButton().click();
        cy.wait("@save_dso").then((interception) => {
            expect(interception.response.statusCode).to.equal(200);
        });

        // verify the new dso value
        multiCalendarPage.verifyDsoValueInCell(multiCalendarInput.listingId, dsoInput.value3);
    });
});


context("test cases for drag and drop", () => {
    it("a DSO change and verify that the Summary and final price updates", () => {
        multiCalendarPageUtils.searchForListing(multiCalendarInput.listingId);

        // select dates by drag and drop
        multiCalendarPageUtils.selectCustomDatesByDragDrop(dsoInput.date5, dsoInput.date6);
        dsoPage.getDsoPanel().should('be.visible');
        dsoPage.getDsoPanelHeading().should('have.text', 'Date Specific Overrides');
        dsoPage.getNewFinalPrice().click();
        dsoPage.getNewFinalPrice().clear();
        dsoPage.getNewFinalPrice().type(dsoInput.value1);
        dsoPage.getAddButton().click();
        cy.wait("@bulk_dso").then((interception) => {
            expect(interception.response.statusCode).to.equal(200);
        });
        multiCalendarPage.verifyDsoValueInCell(multiCalendarInput.listingId, dsoInput.value1);
    })
});

context("test cases for invalid input", () => {
    it("invalid characters or out-of-range percentages", () => {
        multiCalendarPage.getThreeDotsOfListing(multiCalendarInput.listingId).click();
        multiCalendarPage.getOptionMenuItem(multiCalendarInput.listingId).should('be.visible').and('contain', 'Add Overrides')
        multiCalendarPage.getAddOverridesOption(multiCalendarInput.listingId).click();
        dsoPage.getNewFinalPrice().click();
        dsoPage.getNewFinalPrice().clear();
        // add invalid or special characters
        dsoPage.getNewFinalPrice().type(dsoInput.invalidValue);
        dsoPage.getAddButton().click();
        // verify error message for invalid input
        dsoPage.getErrorMessage().should('be.visible').and('contain', 'Percentage custom pricing needs to be a number');
        dsoPage.getNewFinalPrice().click();
        dsoPage.getNewFinalPrice().clear();

        // add out of range value
        dsoPage.getNewFinalPrice().type(dsoInput.outOfRangeValue);
        dsoPage.getAddButton().click();
        // verify error message for out of range value
        dsoPage.getErrorMessage().should('be.visible').and('contain', 'Cannot be less than -75%');
        // cancel the dso
        dsoPage.getCancelButton().click();
    });
});
