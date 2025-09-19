const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const port = 3000;

// Sua chave de API adicionada aqui
const API_KEY = "AIzaSyAwrox3fmT3nSuck2mY7FAhwPySYDTVFhI"; 
const genAI = new GoogleGenerativeAI(API_KEY);

// Middleware para permitir requisições de outras origens e processar JSON
app.use(cors());
app.use(express.json());

// Endpoint para processar a requisição de chat
app.post('/ask', async (req, res) => {
    try {
        const userMessage = req.body.message;

        if (!userMessage) {
            return res.status(400).json({ error: 'Conteúdo da mensagem é obrigatório.' });
        }

        // Escolha o modelo que deseja usar
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // Envia a mensagem para a API do Gemini
        const result = await model.generateContent(userMessage);
        const response = await result.response;
        const text = response.text();

        // Envia a resposta da IA de volta para o frontend
        res.json({ response: text });
    } catch (error) {
        console.error('Erro ao gerar conteúdo:', error);
        res.status(500).json({ error: 'Falha ao obter resposta da IA.' });
    }
});

// Inicia o servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});