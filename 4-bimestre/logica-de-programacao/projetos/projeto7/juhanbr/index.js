const prompt = require("prompt-sync")()
 
const limiteEstoqueBaixo = Number(prompt("Limite de estoque baixo: "))
const quantidade = Number(prompt("Quantidade de produtos: "))
 
const catalogo = []
 
for (let i = 1; i <= quantidade; i++) {
    const nome = prompt(`Produto ${i} - nome: `)
    const preco = Number(prompt(`Produto ${i} - preço: `))
    const estoque = Number(prompt(`Produto ${i} - estoque: `))
 
    catalogo.push({ nome, preco, estoque })
}
 
const nomeReajuste = prompt("Reajuste - nome do produto: ")
const aumento = Number(prompt("Reajuste - aumento: "))
 
let produtoMaisCaro = catalogo[0].nome
let maiorPreco = catalogo[0].preco
 
for (let i = 1; i < catalogo.length; i++) {
    if (catalogo[i].preco > maiorPreco) {
        maiorPreco = catalogo[i].preco
        produtoMaisCaro = catalogo[i].nome
    }
}
 
let estoqueTotal = 0
 
for (let i = 0; i < catalogo.length; i++) {
    estoqueTotal += catalogo[i].estoque
}
 
let produtosComEstoqueBaixo = 0
 
for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].estoque <= limiteEstoqueBaixo) {
        produtosComEstoqueBaixo++
    }
}
 
for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].nome === nomeReajuste) {
        console.log(`Preço antes: ${catalogo[i].preco}`)
        catalogo[i].preco += aumento
        console.log(`Preço depois: ${catalogo[i].preco}`)
    }
}
 
const resumo = `Produto mais caro: ${produtoMaisCaro}
Estoque total: ${estoqueTotal}
Produtos com estoque baixo: ${produtosComEstoqueBaixo}`
 
console.log(resumo)
 
module.exports = {
    catalogo,
    limiteEstoqueBaixo,
    produtoMaisCaro,
    estoqueTotal,
    produtosComEstoqueBaixo,
    resumo
}
