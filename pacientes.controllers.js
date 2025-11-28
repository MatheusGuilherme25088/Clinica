const db = require("../data/connection");

const listarPacientes = async (req, res) => {
    try {
        const [pacientes] = await db.query("SELECT * FROM pacientes;");
        res.status(200).json(pacientes);
    } catch (err) {
        res.status(500).json(err);
    }
};

const buscarPacientes = async (req, res) => {
    const { id } = req.params;

    try {
        const [paciente] = await db.query("SELECT * FROM pacientes WHERE id = ?;", [id]);

        if (paciente.length === 0)
            return res.status(404).json({ message: "Paciente não encontrado" });

        res.status(200).json(paciente[0]);
    } catch (err) {
        res.status(500).json(err);
    }
};

const cadastrarPacientes = async (req, res) => {
    const { nome, email, telefone, cpf, endereco } = req.body;

    try {
        const [pacienteExistente] = await db.query(
            "SELECT id FROM pacientes WHERE cpf = ? OR email = ?;",
            [cpf, email]
        );

        if (pacienteExistente.length > 0) {
            return res.status(400).json({ 
                message: "Já existe um paciente cadastrado com este CPF ou email" 
            });
        }

        const result = await db.query(
            "INSERT INTO pacientes (nome, email, telefone, cpf, endereco) VALUES (?, ?, ?, ?, ?);",
            [nome, email, telefone, cpf, endereco]
        );

        res.status(201).json({
            id: result[0].insertId,
            nome,
            email,
            telefone,
            cpf,
            endereco
        });

    } catch (err) {
        res.status(500).json(err);
    }
};

const atualizarPacientes = async (req, res) => {
    const { id } = req.params;
    const { nome, email, telefone, cpf, endereco } = req.body;

    try {
        await db.query(
            "UPDATE pacientes SET nome = ?, email = ?, telefone = ?, cpf = ?, endereco = ? WHERE id = ?;",
            [nome, email, telefone, cpf, endereco, id]
        );

        res.status(200).json({ message: "Paciente atualizado" });

    } catch (err) {
        res.status(500).json(err);
    }
};

const deletarPacientes = async (req, res) => {
    const { id } = req.params;

    try {
        const [consultas] = await db.query(
            "SELECT id FROM consultas WHERE id_paciente = ? AND status != 'finalizada';",
            [id]
        );

        if (consultas.length > 0) {
            return res.status(400).json({ 
                message: "Não é possível excluir paciente com consultas pendentes" 
            });
        }

        await db.query("DELETE FROM pacientes WHERE id = ?;", [id]);
        res.status(200).json({ message: "Paciente removido" });
    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    listarPacientes,
    buscarPacientes,
    cadastrarPacientes,
    atualizarPacientes,
    deletarPacientes
};