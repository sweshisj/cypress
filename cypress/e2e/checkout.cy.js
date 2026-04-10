describe('Chcekout Flow', () => {

    beforeEach(() => {
        cy.login('standard_user', 'secret_sauce');
    });

    it('User can successfully complete checkout flow', () => {
        // Add items to cart
        cy.get('.inventory_item button').first().click();

        // Go to cart
        cy.get('.shopping_cart_link').click();
        cy.url().should('include', '/cart');

        // Proceed to checkout
        cy.get('[data-test="checkout"]').should('be.visible').click();
        cy.url().should('include', '/checkout-step-one');

        // Fill in checkout information using fixture data
        cy.fixture('checkoutData').then((data) => {
            cy.get('[data-test="firstName"]').type(data.firstName);
            cy.get('[data-test="lastName"]').type(data.lastName);
            cy.get('[data-test="postalCode"]').type(data.postalCode);

            cy.get('[data-test="continue"]').should('be.enabled').click();
        });

        //Finish checkout
        cy.url().should('include', '/checkout-step-two');
        cy.get('[data-test="finish"]').should('be.enabled').click();

        // Verify checkout completion
        cy.url().should('include', '/checkout-complete');
        cy.get('.complete-header').should('contain', 'Thank you ');

        //Back to products
        cy.get('[data-test="back-to-products"]').should('be.enabled').click();
        cy.contains('Products').should('be.visible');
    });
});