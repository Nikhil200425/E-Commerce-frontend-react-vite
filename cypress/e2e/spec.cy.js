describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://localhost:5173/');
    cy.contains('Order History').click();
    cy.contains('Back').click();
    cy.visit('http://localhost:5173/products');
    cy.url().should('include', '/products');
    cy.contains('View').click();
    cy.contains('Delete');
    cy.contains('Edit');
    cy.contains('Back');
    cy.contains('Add to Cart').click();
    cy.get('nav').within(() => {
      cy.contains('Cart').click();
    });
    cy.contains('Delete');
    cy.contains('Checkout').click();
    cy.url().should('include', '/checkout');
    cy.get('input[placeholder="Name"]').type('Nikhil');
    cy.get('input[placeholder="E-mail"]').type('nikh@gmail.com');
    cy.get('textarea[placeholder="Address"]').type('Mumbai');
    cy.contains('Place Order').click();
    cy.url().should('include', '/products');
  })
})