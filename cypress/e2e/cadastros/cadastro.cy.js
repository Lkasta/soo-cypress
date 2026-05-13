describe('SOO - Tela de Cadastros', () => {
  beforeEach(() => {
    cy.loginSOO()
  })

  it('Deve acessar a tela de Cadastros SOO', () => {
    cy.acessarCadastros()
  })
})