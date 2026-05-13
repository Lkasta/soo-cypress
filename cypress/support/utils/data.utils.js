export function obterDataUmMesDepoisFormatoBR() {
  const hoje = new Date()

  const prazo = new Date(hoje)
  prazo.setMonth(prazo.getMonth() + 1)

  const dia = String(prazo.getDate()).padStart(2, '0')
  const mes = String(prazo.getMonth() + 1).padStart(2, '0')
  const ano = prazo.getFullYear()

  return `${dia}/${mes}/${ano}`
}