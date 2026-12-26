describe('Home page', () => {
  beforeEach(() => {
    cy.visit('/en');
  });

  it('opens the tech stack drawer', () => {
    cy.contains('button', 'More info').click();
    cy.contains('a', 'TypeScript').should('be.visible');
  });

  it('switches the language and the text direction', () => {
    cy.get('html').should('have.attr', 'dir', 'ltr');
    cy.contains('a', 'FA').click();
    cy.location('pathname').should('eq', '/');
    cy.get('html').should('have.attr', 'dir', 'rtl');
  });
});
