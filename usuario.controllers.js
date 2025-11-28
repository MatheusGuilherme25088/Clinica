const db = require("../data/connection");
const jwt = require("jsonwebtoken");

const listarUsuarios = async (req, res) => {
    try {
        const [usuarios] = await db.query("SELECT id, nome, email, cargo FROM clientes;");
        res.status(200).json(usuarios);
    } catch (err) {
        res.status(500).json(err);
    }
};

const buscarUsuario = async (req, res) => {
    const { id } = req.params;

    try {
        const [usuario] = await db.query(
            "SELECT id, nome, email, cargo FROM clientes WHERE id = ?;", 
            [id]
        );

        if (usuario.length === 0)
            return res.status(404).json({ message: "Usuário não encontrado" });

        res.status(200).json(usuario[0]);
    } catch (err) {
        res.status(500).json(err);
    }
};

const cadastrarUsuario = async (req, res) => {
    const { nome, email, senha, cargo } = req.body;

    try {
        // Verificar se usuário já existe
        const [usuarioExistente] = await db.query(
            "SELECT id FROM clientes WHERE email = ?;",
            [email]
        );

        if (usuarioExistente.length > 0) {
            return res.status(400).json({ 
                message: "Já existe um usuário cadastrado com este email" 
            });
        }

        const result = await db.query(
            "INSERT INTO clientes (nome, email, senha, cargo) VALUES (?, ?, ?, ?);",
            [nome, email, senha, cargo]
        );

        res.status(201).json({
            id: result[0].insertId,
            nome,
            email,
            cargo
        });

    } catch (err) {
        res.status(500).json(err);
    }
};

const atualizarUsuario = async (req, res) => {
    const { id } = req.params;
    const { nome, email, senha, cargo } = req.body;

    try {
        await db.query(
            "UPDATE clientes SET nome = ?, email = ?, senha = ?, cargo = ? WHERE id = ?;",
            [nome, email, senha, cargo, id]
        );

        res.status(200).json({ message: "Usuário atualizado" });

    } catch (err) {
        res.status(500).json(err);
    }
};

const deletarUsuario = async (req, res) => {
    const { id } = req.params;

    try {
        await db.query("DELETE FROM clientes WHERE id = ?;", [id]);
        res.status(200).json({ message: "Usuário removido" });
    } catch (err) {
        res.status(500).json(err);
    }
};

const login = async (req, res) => {
    const { email, senha } = req.body;

    try {
        const [usuarios] = await db.query(
            "SELECT id, nome, email, cargo FROM clientes WHERE email = ? AND senha = ?;",
            [email, senha]
        );

        if (usuarios.length === 0) {
            return res.status(401).json({ message: "Credenciais inválidas" });
        }

        const usuario = usuarios[0];
        
        // Gerar token JWT
        const token = jwt.sign(
            { 
                id: usuario.id, 
                nome: usuario.nome, 
                email: usuario.email, 
                cargo: usuario.cargo 
            },
            process.env.SECRET_JWT,
            { expiresIn: '24h' }
        );

        res.status(200).json({
            message: "Login realizado com sucesso",
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                cargo: usuario.cargo
            }
        });

    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    listarUsuarios,
    buscarUsuario,
    cadastrarUsuario,
    atualizarUsuario,
    deletarUsuario,
    login
};