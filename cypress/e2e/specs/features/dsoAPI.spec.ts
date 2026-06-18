
import { LoginPage } from "../../../pageObjects/login.page";
const loginPage = new LoginPage();

context("api validation", () => {
    before(() => {
        cy.login();
    })
    describe('DSO API', () => {

        it('should update DSO successfully', () => {
            const payload = {
                "price": "123454321",
                "reason": "",
                "basePrice": null,
                "priceType": "fixed",
                "pmsName": "vrm",
                "minStay": "",
                "minPrice": "null",
                "minPriceType": "percent_min",
                "maxPrice": "11",
                "maxPriceType": "percent_max",
                "listingId": "VRMREALTY___252",
                "currency": "USD",
                "parentKey": 2102235,
                "page": 1,
                "cacheBuster": 1781770281209,
                "syncChildren": true,
                "isParentListing": true,
                "hasChildren": false,
                "startDate": "Jun 18 2026",
                "endDate": "Jun 20 2026",
                "leadTimeExpiry": "",
                "checkInCheckOutEnabled": false,
                "checkIn": "0000000",
                "checkOut": "1111111",
                "actualStartDate": "2026-06-18",
                "actualEndDate": "2026-06-20",
                "currentRowIndex": 0,
                "snoozeDso": false,
                "isPricingPage": false
            }

            cy.request({
                method: 'POST',
                url: 'https://app.pricelabs.co/api/add_custom_pricing',

                body: payload
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.message).to.eq("SUCCESS");
                expect(response.body.response.success).to.eq("Your custom prices have been updated.");
            });
        });

        it('should show error for invalid login', () => {
            cy.intercept(
                "POST",
                "**/signin"
            ).as("login");

            loginPage.visit();

            loginPage.getEmailInput()
                .clear()
                .type('qa.pricelabs@gmail.com');

            loginPage.getPasswordInput()
                .clear()
                .type('invalidPassword123');

            loginPage.getSubmitButton().click();

            cy.wait('@login').then((interception) => {
                expect(interception.response.statusCode).to.eq(401);
                const bodyStr = typeof interception.response.body === 'string'
                    ? interception.response.body
                    : JSON.stringify(interception.response.body);
                expect(bodyStr).to.contain('Invalid Email or password.');
            });
        })
    });

});

