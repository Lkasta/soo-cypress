export function selecionarPrimeiraOpcaoSelect(nameCampo) {
  cy.get(`[name="${nameCampo}"]`, { timeout: 10000 })
    .should('be.visible')
    .find('option')
    .should('have.length.greaterThan', 1)

  cy.get(`[name="${nameCampo}"]`).then(($select) => {
    const primeiraOpcaoValida = $select.find('option').eq(1).val()

    cy.wrap($select).select(primeiraOpcaoValida, { force: true })
  })
}

export function selecionarPrimeiraOpcaoSelectPorElemento($select) {
  const primeiraOpcaoValida = $select.find('option').eq(1).val()
  cy.wrap($select).select(primeiraOpcaoValida, { force: true })
}