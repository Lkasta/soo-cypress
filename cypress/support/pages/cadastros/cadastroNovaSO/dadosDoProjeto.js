import {
  selecionarPrimeiraOpcaoSelect
} from '../../../utils/select.utils'

export function acessarFormCadastroNovaSO() {
  cy.contains('.card', 'Cadastro Nova SO')
    .should('be.visible')
    .within(() => {
      cy.contains('Acessar').click({ force: true })
    })

  cy.contains('Cadastro SO').should('be.visible')
}

export function buscarCodigoCli(nomeCliente) {
  // Clica na lupa de busca do código do cliente
  cy.get('#buscarCliente').click({ force: true })

  // Aguarda abrir o modal
  cy.contains('.modal', 'Buscar Cliente no SAP', { timeout: 10000 })
    .should('be.visible')
    .as('modalCliente')

  // Digita o nome do cliente
  cy.get('@modalCliente')
    .find('#clientSearchInput')
    .filter(':visible')
    .clear({ force: true })
    .type(nomeCliente, { force: true })

  // Clica em Buscar
  cy.get('@modalCliente')
    .contains('button', 'Buscar')
    .click({ force: true })

  // Aguarda a consulta terminar e a tabela ter resultado com botão
  cy.get('@modalCliente')
    .find('table tbody', { timeout: 15000 })
    .should($tbody => {
      expect($tbody.text()).not.to.contain('Buscando clientes...')

      const linhasComBotao = $tbody.find('tr').filter((index, tr) => {
        return Cypress.$(tr).find('button, .btn').length > 0
      })

      expect(linhasComBotao.length).to.be.greaterThan(0)
    })

  // Clica no botão da primeira linha válida
  cy.get('@modalCliente')
    .find('table tbody tr')
    .filter((index, tr) => {
      return Cypress.$(tr).find('button, .btn').length > 0
    })
    .first()
    .find('button, .btn')
    .click({ force: true })
}

export function preencherPrazoCli() {
  const hoje = new Date()

  const prazo = new Date(hoje)
  prazo.setMonth(prazo.getMonth() + 1)

  const dia = String(prazo.getDate()).padStart(2, '0')
  const mes = String(prazo.getMonth() + 1).padStart(2, '0')
  const ano = prazo.getFullYear()

  const dataFormatada = `${ano}-${mes}-${dia}`

  cy.contains('label', 'Prazo Cli')
    .parent()
    .find('input')
    .clear({ force: true })
    .type(dataFormatada, { force: true })
}

export function preencherConfiguracoesProjeto() {
  // Selects - primeira opção após "-Selecione-"
  selecionarPrimeiraOpcaoSelect('soPlanta')
  selecionarPrimeiraOpcaoSelect('soGerenteVenda')
  selecionarPrimeiraOpcaoSelect('soTpCotacao')

  // Campos texto
  cy.get('[name="soProduto"]')
    .should('be.visible')
    .clear({ force: true })
    .type('JONAS', { force: true })

  cy.get('[name="soApProd"]')
    .should('be.visible')
    .clear({ force: true })
    .type('JONAS', { force: true })
}

export function adicionarPartNumber() {
  // Clica no botão verde da tela principal
  cy.contains('button, a', 'Adicionar Part Number')
    .should('be.visible')
    .click({ force: true })

  // Aguarda abrir o modal
  cy.contains('.modal, .modal-content', 'Adicionar Part Number', { timeout: 10000 })
    .should('be.visible')
    .within(() => {
      // Select: Moeda do Target
      // Como no print não apareceu o name do select, pegamos o primeiro select do modal
      cy.get('select')
        .first()
        .should('be.visible')
        .find('option')
        .should('have.length.greaterThan', 1)

      cy.get('select')
        .first()
        .then(($select) => {
          const primeiraOpcaoValida = $select.find('option').eq(1).val()
          cy.wrap($select).select(primeiraOpcaoValida, { force: true })
        })

      // Campos texto/número
      cy.get('[name="codAdd"]')
        .should('be.visible')
        .clear({ force: true })
        .type('101519', { force: true })

      cy.get('[name="soDescInd"]')
        .should('be.visible')
        .clear({ force: true })
        .type('JONAS', { force: true })

      cy.get('[name="soVolInd"]')
        .should('be.visible')
        .clear({ force: true })
        .type('101519', { force: true })

      cy.get('[name="soTar"]')
        .should('be.visible')
        .clear({ force: true })
        .type('101519', { force: true })

      cy.get('[name="soNcm"]')
        .should('be.visible')
        .clear({ force: true })
        .type('101519', { force: true })

      // Valida se existe botão Adicionar
      cy.contains('button, a', 'Adicionar')
        .should('be.visible')

      // Clica em Adicionar
      cy.contains('button, a', 'Adicionar')
        .click({ force: true })

      // Valida se o item entrou na tabela
      cy.contains('td', '101519', { timeout: 10000 })
        .should('be.visible')

      cy.contains('td', 'JONAS')
        .should('be.visible')

      // Valida se existe botão Salvar e Fechar
      cy.contains('button, a', 'Salvar e Fechar')
        .should('be.visible')

      // Clica em Salvar e Fechar
      cy.contains('button, a', 'Salvar e Fechar')
        .click({ force: true })
    })
}

export function preencherRequisitosEspeciais() {
  // Requisitos Estatutários e Regulamentares aplicáveis?
  selecionarPrimeiraOpcaoSelect('soRqReg')

  cy.get('[name="soObsreq"]')
    .should('be.visible')
    .clear({ force: true })
    .type('JONAS', { force: true })

  // Possui Características Especiais?
  selecionarPrimeiraOpcaoSelect('soCarSeg')

  cy.get('[name="soObsseg"]')
    .should('be.visible')
    .clear({ force: true })
    .type('JONAS', { force: true })
}

export function preencherEspecificacoesComunicacao() {
  // Idioma
  selecionarPrimeiraOpcaoSelect('selIdioma')

  // Software
  selecionarPrimeiraOpcaoSelect('selSoftware')

  // Outros
  cy.get('[name="soEspOutros"]')
    .should('be.visible')
    .clear({ force: true })
    .type('JONAS', { force: true })
}

export function confirmarConclusaoCadastroSO() {
  cy.get('[name="checklistso"]')
    .should('exist')
    .check({ force: true })

  cy.get('[name="checklistso"]')
    .should('be.checked')
}
