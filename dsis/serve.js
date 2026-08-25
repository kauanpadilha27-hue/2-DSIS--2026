const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_PATH = path.join(__dirname, 'bancoDeDadosFalso.json');
app.use(express.json());
app.use(express.static('public'));
function lerBancoDeDados() {
    try {
        const data = fs.readFileSync(DB_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}
function salvarBancoDeDados(dados) {
    fs.writeFileSync(DB_PATH, JSON.stringify(dados, null, 2), 'utf-8');
}
app.post('/produtos', (req, res) => {
    const { nome, preco, quantidade } = req.body;
    if (!nome || typeof nome !== 'string' || nome.trim() === '') {
        return res.status(400).json({ mensagem: 'O nome do produto é obrigatório.' });
    }

    const precoNum = Number(preco);
    const quantidadeNum = Number(quantidade);

    if (isNaN(precoNum) || precoNum <= 0) {
        return res.status(400).json({ mensagem: 'O preço deve ser um valor numérico maior que zero.' });
    }

    if (isNaN(quantidadeNum) || quantidadeNum < 0) {
        return res.status(400).json({ mensagem: 'A quantidade não pode ser negativa.' });
    }

    const produtos = lerBancoDeDados();
    const novoId = produtos.length > 0 ? produtos[produtos.length - 1].id + 1 : 1;

    const novoProduto = {
        id: novoId,
        nome: nome.trim(),
        preco: precoNum,
        quantidade: quantidadeNum
    };

    produtos.push(novoProduto);
    salvarBancoDeDados(produtos);

    return res.status(201).json(novoProduto);
});
app.get('/produtos', (req, res) => {
    const produtos = lerBancoDeDados();
    return res.json(produtos);
});
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});