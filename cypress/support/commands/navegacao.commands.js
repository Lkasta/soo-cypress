Cypress.Commands.add('acessarCadastros', () => {
  cy.contains('.card', 'Cadastro')
    .should('be.visible')
    .within(() => {
      cy.contains('Acessar').click({ force: true })
    })

  cy.contains('Cadastros SOO').should('be.visible')
})