const formProduto = document.getElementById('form-produto');
const tabelaProdutos = document.getElementById('tabela-produtos');

// Função para buscar e exibir produtos na tabela
async function buscarProdutos() {
    try {
        const resposta = await fetch('/produtos');
        const produtos = await resposta.json();

        tabelaProdutos.innerHTML = '';

        produtos.forEach(produto => {
            const linha = document.createElement('tr');
            linha.innerHTML = `
                <td>${produto.id}</td>
                <td>${produto.nome}</td>
                <td>R$ ${Number(produto.preco).toFixed(2).replace('.', ',')}</td>
                <td>${produto.quantidade}</td>
            `;
            tabelaProdutos.appendChild(linha);
        });
    } catch (erro) {
        console.error('Erro ao buscar produtos:', erro);
    }
}

// Capturar o evento de envio do formulário
formProduto.addEventListener('submit', async (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const preco = document.getElementById('preco').value;
    const quantidade = document.getElementById('quantidade').value;

    const novoProduto = { nome, preco, quantidade };

    try {
        const resposta = await fetch('/produtos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(novoProduto)
        });

        if (resposta.ok) {
            formProduto.reset();
            buscarProdutos();
        } else {
            const erro = await resposta.json();
            alert(`Erro: ${erro.mensagem}`);
        }
    } catch (erro) {
        console.error('Erro na requisição:', erro);
    }
});

// Atualizar a tabela assim que a página carregar
window.addEventListener('DOMContentLoaded', buscarProdutos);