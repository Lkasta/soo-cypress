export function preencherTextoPorName(nameCampo, valor = 'JONAS') {
  cy.get(`[name="${nameCampo}"]`, { timeout: 10000 })
    .should('be.visible')
    .clear({ force: true })
    .type(valor, { force: true })
}

export function preencherNumeroPorName(nameCampo, valor = '101519') {
  cy.get(`[name="${nameCampo}"]`, { timeout: 10000 })
    .should('be.visible')
    .clear({ force: true })
    .type(valor, { force: true })
}