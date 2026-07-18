import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({
            status: 401,
            error: "Unauthorized",
            message: "Acceso denegado. No se proporcionó la cabecera Authorization."
        });
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({
            status: 401,
            error: "Unauthorized",
            message: "Formato de token inválido. Debe ser 'Bearer [Token]'"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({
            status: 403,
            error: "Forbidden",
            message: "Token inválido o expirado. No tenés permisos para realizar esta operación."
        });
    }
};