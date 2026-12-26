describe('Home page', () => {
  beforeEach(() => {
    cy.visit('/en');
  });

  it('shows the details of a part', () => {
    cy.contains('button', 'TypeScript').click();
    cy.contains('a', 'TypeScript docs').should('be.visible');
  });

  it('switches the language and the text direction', () => {
    cy.get('html').should('have.attr', 'dir', 'ltr');
    cy.contains('a', 'فارسی').click();
    cy.location('pathname').should('eq', '/');
    cy.get('html').should('have.attr', 'dir', 'rtl');
  });
});
