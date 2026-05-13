
import {
  buscarCodigoCli as buscarCodigoCliente,
  preencherPrazoCli as preencherPrazoCliente,
  preencherConfiguracoesProjeto,
  adicionarPartNumber,
  preencherRequisitosEspeciais,
  preencherEspecificacoesComunicacao,
  confirmarConclusaoCadastroSO
} from '../../support/pages/cadastros/cadastroNovaSO/dadosDoProjeto'

import {
  acessarFormularioCadastroNovaSO
} from '../../support/pages/cadastros/cadastroNovaSO/cadastroNovaSO.page'

describe('SOO - Cadastro Nova SO', () => {
  beforeEach(() => {
    cy.loginSOO()
    cy.acessarCadastros()
    acessarFormularioCadastroNovaSO()
  })

  it('Deve preencher dados iniciais da Nova SO', () => {
    buscarCodigoCliente('JONAS')
    preencherPrazoCliente()
    preencherConfiguracoesProjeto()
    adicionarPartNumber()
    preencherRequisitosEspeciais()
    preencherEspecificacoesComunicacao()
    confirmarConclusaoCadastroSO()
  })
})
