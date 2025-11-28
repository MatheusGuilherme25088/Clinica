const db = require("../data/connection");

const listarMedicos = async (req, res) => {
    try {
        const [medicos] = await db.query("SELECT * FROM médicos;");
        res.status(200).json(medicos);
    } catch (err) {
        res.status(500).json(err);
    }
};

const buscarMedico = async (req, res) => {
    const { id } = req.params;

    try {
        const [medico] = await db.query("SELECT * FROM médicos WHERE id = ?;", [id]);

        if (medico.length === 0)
            return res.status(404).json({ message: "Médico não encontrado" });

        res.status(200).json(medico[0]);
    } catch (err) {
        res.status(500).json(err);
    }
};

const cadastrarMedico = async (req, res) => {
    const { nome, email, telefone, cpf, endereco, especialidade, senha } = req.body;

    try {
        const [medicoExistente] = await db.query(
            "SELECT id FROM médicos WHERE cpf = ? OR email = ?;",
            [cpf, email]
        );

        if (medicoExistente.length > 0) {
            return res.status(400).json({ 
                message: "Já existe um médico cadastrado com este CPF ou email" 
            });
        }

        const result = await db.query(
            "INSERT INTO médicos (nome, email, telefone, cpf, endereco, especialidade, senha) VALUES (?, ?, ?, ?, ?, ?, ?);",
            [nome, email, telefone, cpf, endereco, especialidade, senha]
        );

        res.status(201).json({
            id: result[0].insertId,
            nome,
            email,
            telefone,
            cpf,
            endereco,
            especialidade
        });

    } catch (err) {
        res.status(500).json(err);
    }
};

const atualizarMedico = async (req, res) => {
    const { id } = req.params;
    const { nome, email, telefone, cpf, endereco, especialidade, senha } = req.body;

    try {
        await db.query(
            "UPDATE médicos SET nome = ?, email = ?, telefone = ?, cpf = ?, endereco = ?, especialidade = ?, senha = ? WHERE id = ?;",
            [nome, email, telefone, cpf, endereco, especialidade, senha, id]
        );

        res.status(200).json({ message: "Médico atualizado" });

    } catch (err) {
        res.status(500).json(err);
    }
};

const deletarMedico = async (req, res) => {
    const { id } = req.params;

    try {
        const [consultas] = await db.query(
            "SELECT id FROM consultas WHERE id_médico = ? AND status != 'finalizada';",
            [id]
        );

        if (consultas.length > 0) {
            return res.status(400).json({ 
                message: "Não é possível excluir médico com consultas pendentes" 
            });
        }

        await db.query("DELETE FROM médicos WHERE id = ?;", [id]);
        res.status(200).json({ message: "Médico removido" });
    } catch (err) {
        res.status(500).json(err);
    }
};

const consultasPorMedico = async (req, res) => {
    const { id } = req.params;

    try {
        const [consultas] = await db.query(`
            SELECT 
                c.id,
                c.data,
                c.hora,
                c.status,
                p.nome as paciente_nome,
                p.telefone,
                p.email as paciente_email
            FROM consultas c
            INNER JOIN pacientes p ON c.id_paciente = p.id
            WHERE c.id_médico = ?
            ORDER BY c.data, c.hora;
        `, [id]);

        res.status(200).json(consultas);
    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    listarMedicos,
    buscarMedico,
    cadastrarMedico,
    atualizarMedico,
    deletarMedico,
    consultasPorMedico
};