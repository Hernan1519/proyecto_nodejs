import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import productsRouter from './src/routes/products.routes.js';
import authRouter from './src/routes/auth.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.get('/health', (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "El servidor de TechLab está encendido y respondiendo correctamente."
    });
});

app.use('/auth', authRouter);
app.use('/api', productsRouter);

app.use((req, res, next) => {
    res.status(404).json({
        status: 404,
        error: "Not Found",
        message: `La ruta solicitada '${req.originalUrl}' con el método [${req.method}] no existe en este servidor.`
    });
});

app.listen(PORT, () => {
    console.log(`Servidor TechLab corriendo con éxito en http://localhost:${PORT}`);
});