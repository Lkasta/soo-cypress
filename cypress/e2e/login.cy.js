describe('SOO - Login', () => {
  it('Deve logar no sistema SOO com usuário', () => {
    cy.visit('http://localhost:8080/so-e/')

    cy.get('#usuario').type('lfkarpinski', { force: true })
    cy.get('#senha').type('123456', { force: true })

    cy.contains('Entrar').click({ force: true })

    cy.contains('Solicitação de Orçamento Eletrônico').should('be.visible')
  })
})