import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import multer from 'multer';
import authRoutes from './routes/auth';
import petsRoutes from './routes/pets';
import favoritesRoutes from './routes/favorites';
import adoptionRequestsRoutes from './routes/adoptionRequests';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/auth', authRoutes);
app.use('/pets', petsRoutes);
app.use('/favorites', favoritesRoutes);
app.use('/adoption-requests', adoptionRequestsRoutes);

// Tratamento de erros: por exemplo, foto maior que 5 MB vira 400 em vez de 500
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: 'erro interno do servidor' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
