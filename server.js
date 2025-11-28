console.log("🔄 Iniciando servidor TESTE...");

require("dotenv").config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(express.json());
app.use(cors()); 

app.get('/', (req, res) => {
    res.json({ 
        message: '✅ BACKEND FUNCIONANDO!',
        status: 'online',
        data: new Date().toISOString()
    });
});

app.get('/api/consultas', (req, res) => {
    const consultas = [
        {
            "id": 1,
            "paciente_nome": "Ana Costa",
            "telefone": "(11) 99999-1234",
            "medico_nome": "Dra. Camila", 
            "especialidade": "Cardiologia",
            "data": "2024-09-25",
            "hora": "14:00",
            "status": "agendada"
        },
        {
            "id": 2,
            "paciente_nome": "Jose Silva",
            "telefone": "(11) 98888-5678", 
            "medico_nome": "Dr. Rodrigo",
            "especialidade": "Clinico Geral",
            "data": "2024-09-26", 
            "hora": "09:30",
            "status": "finalizada"
        },
        {
            "id": 3,
            "paciente_nome": "Maria Lima",
            "telefone": "(11) 97777-4321",
            "medico_nome": "Dra. Camila",
            "especialidade": "Cardiologia", 
            "data": "2024-09-27",
            "hora": "10:15",
            "status": "em andamento"
        }
    ];
    res.json(consultas);
});

app.get('/api/pacientes', (req, res) => {
    res.json([
        {id: 1, nome: "Ana Costa", telefone: "(11) 99999-1234"},
        {id: 2, nome: "Jose Silva", telefone: "(11) 98888-5678"},
        {id: 3, nome: "Maria Lima", telefone: "(11) 97777-4321"}
    ]);
});


app.get('/api/relatorios/especialidade', (req, res) => {
    res.json([
        {especialidade: "Cardiologia", total: 2},
        {especialidade: "Clinico Geral", total: 1}
    ]);
});

app.get('/api/relatorios/status', (req, res) => {
    res.json([
        {status: "agendada", total: 1},
        {status: "finalizada", total: 1},
        {status: "em andamento", total: 1}
    ]);
});

app.listen(port, () => {
    console.log(`SERVIDOR TESTE RODANDO NA PORTA ${port}`);
    console.log(' ACESSE: http://localhost:${port}');
    console.log(` CONSULTAS: http://localhost:${port}/api/consultas`);
    console.log(`RELATÓRIOS: http://localhost:${port}/api/relatorios/status`);
});