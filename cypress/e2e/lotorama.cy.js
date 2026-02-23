// =========================
// FUNÇÃO AUXILIAR GLOBAL
// =========================
const pegarNumerosMega = () => {
  return cy.contains(/Mega/i, { timeout: 10000 })
    .parent()
    .find('span')
    .then(($spans) => {
      return [...$spans]
        .map(el => el.innerText.trim())
        .filter(text => /^\d{1,2}$/.test(text))
    })
}

describe('Lotorama - Página Inicial', () => {

  // =========================
  // SETUP GLOBAL
  // =========================
  beforeEach(() => {
    cy.visit('https://lotorama.com.br', { failOnStatusCode: false })
    cy.get('body').should('be.visible')
  })

  // =====================================================
  // 1️⃣ SMOKE TEST - PÁGINA INICIAL (PRIORIDADE MÁXIMA)
  // =====================================================
  context('Página Inicial - Smoke Test', () => {

    it('Deve carregar a página corretamente', () => {
      cy.contains(/Mega/i, { timeout: 10000 }).should('be.visible')
    })

    it('Deve conter o título correto da página', () => {
      cy.title().should('include', 'Lotorama')
    })

    it('Não deve exibir mensagens de erro', () => {
      cy.contains('404').should('not.exist')
      cy.contains('Erro').should('not.exist')
    })

  })

  // =====================================================
  // 2️⃣ VALIDAÇÃO DE JOGOS DISPONÍVEIS
  // =====================================================
  context('Validação de Jogos', () => {

    it('Deve exibir mais de um tipo de jogo', () => {
      cy.contains(/Mega/i).should('exist')
      cy.contains(/Quina/i).should('exist')
    })

  })

  // =====================================================
  // 3️⃣ REGRAS DE NEGÓCIO - MEGA
  // =====================================================
  context('Regras de Negócio - Mega', () => {

    it('Não deve conter números duplicados', () => {
      pegarNumerosMega().then((numeros) => {
        const unicos = [...new Set(numeros)]
        expect(unicos.length).to.eq(numeros.length)
      })
    })

    it('Os números devem estar entre 1 e 60', () => {
      pegarNumerosMega().then((numeros) => {
        numeros.forEach(num => {
          const numero = Number(num)
          expect(numero).to.be.at.least(1)
          expect(numero).to.be.at.most(60)
        })
      })
    })

    it('Os números devem estar ordenados de forma crescente', () => {
      pegarNumerosMega().then((numeros) => {
        const ordenados = [...numeros].sort((a, b) => a - b)
        expect(numeros).to.deep.equal(ordenados)
      })
    })

  })

  // =====================================================
  // 4️⃣ INFORMAÇÕES DO SORTEIO
  // =====================================================
  context('Validação de Informações do Sorteio', () => {

    it('Deve exibir a data do sorteio', () => {
      cy.contains(/\d{2}\/\d{2}\/\d{4}/).should('exist')
    })

    it('A data do sorteio não deve ser futura', () => {
      cy.contains(/\d{2}\/\d{2}\/\d{4}/)
        .invoke('text')
        .then((dataTexto) => {
          const [dia, mes, ano] = dataTexto.split('/')
          const dataSorteio = new Date(`${ano}-${mes}-${dia}`)
          const hoje = new Date()
          expect(dataSorteio.getTime()).to.be.lessThan(hoje.getTime())
        })
    })

    it('O prêmio deve estar formatado corretamente', () => {
      cy.get('body').invoke('text').then((texto) => {
        expect(texto).to.match(/R\$\s?\d{1,3}(\.\d{3})*,\d{2}/)
      })
    })

  })

  // =====================================================
  // 5️⃣ RESPONSIVIDADE
  // =====================================================
  context('Responsividade', () => {

    it('Deve funcionar corretamente no mobile', () => {
      cy.viewport(375, 667)
      cy.contains(/Mega/i, { timeout: 10000 }).should('exist')
    })

  })

  // =====================================================
  // 6️⃣ ESTABILIDADE
  // =====================================================
  context('Estabilidade da Página', () => {

    it('Não deve quebrar ao atualizar múltiplas vezes', () => {
      Cypress._.times(3, () => {
        cy.reload()
        cy.contains(/Mega/i, { timeout: 10000 }).should('exist')
      })
    })

  })

  // =====================================================
  // 7️⃣ PERFORMANCE
  // =====================================================
  context('Performance Básica', () => {

    it('A página deve carregar em até 5 segundos', () => {
      cy.window().then((win) => {
        const timing = win.performance.getEntriesByType('navigation')[0]
        expect(timing.loadEventEnd).to.be.lessThan(5000)
      })
    })

  })

})