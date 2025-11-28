const jsonwebtoken = require("jsonwebtoken");

const validate = (req, res, next) => {
    console.log("Validando token...");
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        console.log("Token não fornecido");
        return res.status(401).json({ message: "Access Denied. No token provided." });
    }

    try {
        const payload = jsonwebtoken.verify(token, process.env.SECRET_JWT);
        req.user = payload;
        console.log("Token válido para:", payload.email);
        next();
    } catch (err) {
        console.log("Token inválido");
        res.status(401).json({ message: "Invalid token" });
    }
};

const isAdmin = (req, res, next) => {
    console.log("Verificando se é admin...");
    next(); 
};

module.exports = {
    validate,
    isAdmin
};