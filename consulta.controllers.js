const db = require("../data/connection");

const listarConsultas = async (req, res) => {
    try {
        const [consultas] = await db.query(`
            SELECT 
                c.id,
                c.data,
                c.hora,
                c.status,
                p.nome as paciente_nome,
                p.telefone,
                m.nome as medico_nome,
                m.especialidade
            FROM consultas c
            INNER JOIN pacientes p ON c.id_paciente = p.id
            INNER JOIN médicos m ON c.id_médico = m.id
            ORDER BY c.data, c.hora;
        `);
        res.status(200).json(consultas);
    } catch (err) {
        res.status(500).json(err);
    }
};

const buscarConsulta = async (req, res) => {
    const { id } = req.params;

    try {
        const [consulta] = await db.query(`
            SELECT 
                c.id,
                c.data,
                c.hora,
                c.status,
                p.nome as paciente_nome,
                p.telefone,
                p.email as paciente_email,
                p.cpf as paciente_cpf,
                m.nome as medico_nome,
                m.especialidade,
                m.telefone as medico_telefone
            FROM consultas c
            INNER JOIN pacientes p ON c.id_paciente = p.id
            INNER JOIN médicos m ON c.id_médico = m.id
            WHERE c.id = ?;
        `, [id]);

        if (consulta.length === 0)
            return res.status(404).json({ message: "Consulta não encontrada" });

        res.status(200).json(consulta[0]);
    } catch (err) {
        res.status(500).json(err);
    }
};

const cadastrarConsulta = async (req, res) => {
    const { id_paciente, id_medico, data, hora, status = "agendada" } = req.body;

    try {
        const [consultaExistente] = await db.query(
            "SELECT id FROM consultas WHERE id_paciente = ? AND id_médico = ? AND data = ?;",
            [id_paciente, id_medico, data]
        );

        if (consultaExistente.length > 0) {
            return res.status(400).json({ 
                message: "Já existe uma consulta para este paciente com este médico nesta data" 
            });
        }

        const hoje = new Date().toISOString().split('T')[0];
        if (data < hoje) {
            return res.status(400).json({ 
                message: "Não é possível agendar consultas para datas passadas" 
            });
        }

        const result = await db.query(
            "INSERT INTO consultas (id_paciente, id_médico, data, hora, status) VALUES (?, ?, ?, ?, ?);",
            [id_paciente, id_medico, data, hora, status]
        );

        const [novaConsulta] = await db.query(`
            SELECT 
                c.id,
                c.data,
                c.hora,
                c.status,
                p.nome as paciente_nome,
                p.telefone,
                m.nome as medico_nome,
                m.especialidade
            FROM consultas c
            INNER JOIN pacientes p ON c.id_paciente = p.id
            INNER JOIN médicos m ON c.id_médico = m.id
            WHERE c.id = ?;
        `, [result[0].insertId]);

        res.status(201).json(novaConsulta[0]);

    } catch (err) {
        res.status(500).json(err);
    }
};

const atualizarConsulta = async (req, res) => {
    const { id } = req.params;
    const { data, hora, status } = req.body;

    try {
        // Verificar se a consulta existe
        const [consultaExistente] = await db.query(
            "SELECT id FROM consultas WHERE id = ?;",
            [id]
        );

        if (consultaExistente.length === 0) {
            return res.status(404).json({ message: "Consulta não encontrada" });
        }

        await db.query(
            "UPDATE consultas SET data = ?, hora = ?, status = ? WHERE id = ?;",
            [data, hora, status, id]
        );

        res.status(200).json({ message: "Consulta atualizada" });

    } catch (err) {
        res.status(500).json(err);
    }
};

const deletarConsulta = async (req, res) => {
    const { id } = req.params;

    try {
        await db.query("DELETE FROM consultas WHERE id = ?;", [id]);
        res.status(200).json({ message: "Consulta removida" });
    } catch (err) {
        res.status(500).json(err);
    }
};

// Relatórios
const consultasPorEspecialidade = async (req, res) => {
    try {
        const [result] = await db.query(`
            SELECT 
                m.especialidade,
                COUNT(c.id) as total_consultas
            FROM consultas c
            INNER JOIN médicos m ON c.id_médico = m.id
            GROUP BY m.especialidade
            ORDER BY total_consultas DESC;
        `);
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json(err);
    }
};

const pacientesPorMedico = async (req, res) => {
    try {
        const [result] = await db.query(`
            SELECT 
                m.nome as medico_nome,
                m.especialidade,
                COUNT(DISTINCT c.id_paciente) as total_pacientes
            FROM consultas c
            INNER JOIN médicos m ON c.id_médico = m.id
            GROUP BY m.id, m.nome, m.especialidade
            ORDER BY total_pacientes DESC;
        `);
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json(err);
    }
};

const consultasPorStatus = async (req, res) => {
    try {
        const [result] = await db.query(`
            SELECT 
                status,
                COUNT(id) as total
            FROM consultas
            GROUP BY status
            ORDER BY total DESC;
        `);
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    listarConsultas,
    buscarConsulta,
    cadastrarConsulta,
    atualizarConsulta,
    deletarConsulta,
    consultasPorEspecialidade,
    pacientesPorMedico,
    consultasPorStatus
};