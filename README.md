# Rastreador de Despesas

Projeto desenvolvido no Sprint 7 do curso FullStack da **TripleTen**.

Um aplicativo web simples para controlar o orçamento pessoal: você define quanto pode gastar, registra suas despesas por categoria e acompanha as estatísticas em tempo real.

## Funcionalidades

- **Orçamento:** defina o valor total disponível para gastar.
- **Estatísticas gerais:** despesas totais, despesa média e saldo restante.
- **Cor do saldo:**
  - 🟢 verde quando o saldo está confortável;
  - 🟠 laranja quando está abaixo de 25% do orçamento;
  - 🔴 vermelho quando fica negativo.
- **Estatísticas por categoria:** total gasto em Mercado, Comer fora, Transporte, Casa e Assinaturas.
- **Maior categoria:** mostra onde você mais gastou.
- **Adicionar e remover despesas** por meio de um formulário em popup.
- **Dados salvos no navegador** com `localStorage`: as despesas continuam lá ao recarregar a página.

## Tecnologias

- HTML5
- CSS3 (metodologia **BEM**)
- JavaScript (ES6)

## Conceitos de JavaScript praticados

- Variáveis com `let` e `const`
- Arrays aninhados para guardar os dados (`["categoria", valor]`)
- Laços `for...of` para percorrer e somar valores
- Funções com parâmetros e `return`
- Condicionais `if / else if / else`
- Métodos de array como `push()`
- Algoritmo para encontrar o maior valor de uma lista
- Reaproveitamento de funções (uma função chamando outra)

## Estrutura do projeto

```
├── index.html
├── blocks/          # estilos de cada bloco (BEM)
├── pages/           # estilo principal da página
├── vendor/          # fontes e normalize.css
├── images/
└── scripts/
    ├── calculations.js   # variáveis e funções de cálculo
    ├── handle-html.js    # interação com a página (DOM)
    └── index.js          # inicialização e localStorage
```

## Autor

**Felipe Leite**, estudante FullStack na TripleTen.
GitHub: [@8felps8](https://github.com/8felps8)

🔗 **[Ver o projeto online](https://8felps8.github.io/web_project_expenses_pt/)**
