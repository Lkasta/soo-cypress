export function acessarFormularioCadastroNovaSO() {
  cy.contains('.card', 'Cadastro Nova SO')
    .should('be.visible')
    .within(() => {
      cy.contains('Acessar').click({ force: true })
    })

  cy.contains('Cadastro SO').should('be.visible')
}

export function acessarTab(nomeTab) {
  cy.contains('a, button, li', nomeTab)
    .should('be.visible')
    .click({ force: true })
}