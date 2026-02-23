# 🧪 QA Automation Project – Lotorama

Projeto de automação de testes desenvolvido com **Cypress**, focado na validação da página inicial do site Lotorama.

Este projeto simula um ambiente real de testes, aplicando organização por criticidade, validação de regras de negócio e boas práticas de automação.

---

## 🎯 Objetivo

Garantir a qualidade da página inicial através da validação de:

- Estrutura da aplicação
- Exibição correta dos jogos
- Regras de negócio da Mega Sena
- Validação de datas e valores
- Responsividade
- Estabilidade
- Performance básica

---

## 🛠 Tecnologias Utilizadas

- Cypress
- JavaScript
- Node.js
- Git & GitHub

---

## 🧠 Estratégia de Testes Aplicada

Os testes foram organizados por blocos de validação:

---

### 1️⃣ Smoke Test – Página Inicial (Prioridade Alta)

Validação crítica para garantir que o sistema está operacional.

✔ Página carrega corretamente  
✔ Título correto  
✔ Ausência de mensagens de erro (404 / Erro)  

---

### 2️⃣ Validação de Jogos

✔ Exibição da Mega Sena  
✔ Exibição da Quina  
✔ Presença de múltiplos jogos  

---

### 3️⃣ Regras de Negócio – Mega Sena

Validação das regras fundamentais da loteria.

✔ Números não duplicados  
✔ Números entre 1 e 60  
✔ Números ordenados crescentemente  
✔ Extração dinâmica via função auxiliar reutilizável  

Função aplicada no projeto:

```javascript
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
