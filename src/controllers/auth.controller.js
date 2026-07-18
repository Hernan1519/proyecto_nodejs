import jwt from 'jsonwebtoken';

const DEFAULT_USER = {
    email: "javier_rios@email.com",
    password: "contraseña123"
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (email === DEFAULT_USER.email && password === DEFAULT_USER.password) {
            const payload = {
                email: DEFAULT_USER.email,
                role: "admin"
            };

            const token = jwt.sign(
                payload,
                process.env.JWT_SECRET,
                { expiresIn: '1h' }
            );

            return res.status(200).json({
                status: 200,
                message: "Autenticación exitosa.",
                token_type: "Bearer",
                accessToken: token
            });
        }

        return res.status(401).json({
            status: 401,
            error: "Unauthorized",
            message: "Credenciales inválidas. El correo electrónico o la contraseña son incorrectos."
        });

    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: "Internal Server Error",
            message: error.message
        });
    }
};