import { Router } from 'express';
import { z } from 'zod';
import prisma from '../prisma';
import { requireAuth } from '../middlewares/requireAuth';

const router = Router();

// Todas as rotas de solicitações exigem login
router.use(requireAuth);

const createSchema = z.object({
  petId: z.string().min(1, 'petId é obrigatório'),
  message: z.string().trim().min(1, 'mensagem é obrigatória'),
});

const statusSchema = z.object({
  status: z.enum(['ACCEPTED', 'REJECTED']),
});

// Adotante cria uma solicitação (status inicial: PENDING)
router.post('/', async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'ADOPTER') {
      return res.status(403).json({ error: 'apenas adotantes podem solicitar adoção' });
    }

    const result = createSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.issues[0].message });
    }

    const pet = await prisma.pet.findUnique({ where: { id: result.data.petId } });
    if (!pet) {
      return res.status(404).json({ error: 'pet não encontrado' });
    }

    const request = await prisma.adoptionRequest.create({
      data: {
        petId: result.data.petId,
        message: result.data.message,
        userId: req.user.id,
      },
    });

    res.status(201).json(request);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'erro ao criar solicitação' });
  }
});

// Abrigo lista as solicitações recebidas nos seus pets (com pet e dados do adotante)
router.get('/', async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'SHELTER') {
      return res.status(403).json({ error: 'apenas abrigos podem ver as solicitações' });
    }

    const requests = await prisma.adoptionRequest.findMany({
      where: { pet: { shelterId: req.user.id } },
      include: {
        pet: true,
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json(requests);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'erro ao buscar solicitações' });
  }
});

// Abrigo aceita ou rejeita uma solicitação
router.patch('/:id', async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'SHELTER') {
      return res.status(403).json({ error: 'apenas abrigos podem alterar solicitações' });
    }

    const id = req.params.id as string;

    const result = statusSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: 'status deve ser ACCEPTED ou REJECTED' });
    }

    const request = await prisma.adoptionRequest.findUnique({
      where: { id },
      include: { pet: true },
    });
    if (!request) {
      return res.status(404).json({ error: 'solicitação não encontrada' });
    }

    if (request.pet.shelterId !== req.user.id) {
      return res.status(403).json({ error: 'esta solicitação não é de um pet seu' });
    }

    const updated = await prisma.adoptionRequest.update({
      where: { id },
      data: { status: result.data.status },
    });

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'erro ao atualizar solicitação' });
  }
});

export default router;
