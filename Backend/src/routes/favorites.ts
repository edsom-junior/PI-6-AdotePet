import { Router } from 'express';
import prisma from '../prisma';
import { requireAuth } from '../middlewares/requireAuth';

const router = Router();

// Todas as rotas de favoritos exigem login
router.use(requireAuth);

// Lista os pets favoritados pelo usuário logado
router.get('/', async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'não autenticado' });
    }

    const favorites = await prisma.favorite.findMany({
      where: { userId: req.user.id },
      include: { pet: true },
    });

    res.json(favorites.map((favorite) => favorite.pet));
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'erro ao buscar favoritos' });
  }
});

// Favorita um pet (se já estiver favoritado, não duplica)
router.post('/:petId', async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'não autenticado' });
    }

    const petId = req.params.petId as string;
    const userId = req.user.id;

    const pet = await prisma.pet.findUnique({ where: { id: petId } });
    if (!pet) {
      return res.status(404).json({ error: 'pet não encontrado' });
    }

    const favorite = await prisma.favorite.upsert({
      where: { userId_petId: { userId, petId } },
      update: {},
      create: { userId, petId },
    });

    res.status(201).json(favorite);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'erro ao favoritar pet' });
  }
});

// Remove dos favoritos (se não estava favoritado, também responde sucesso)
router.delete('/:petId', async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'não autenticado' });
    }

    const petId = req.params.petId as string;

    await prisma.favorite.deleteMany({
      where: { userId: req.user.id, petId },
    });

    res.json({ message: 'favorito removido' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'erro ao remover favorito' });
  }
});

export default router;
