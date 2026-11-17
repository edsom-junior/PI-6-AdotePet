import { Router } from 'express';
import multer from 'multer';
import { z } from 'zod';
import { Prisma } from '@prisma/client';
import prisma from '../prisma';
import cloudinary from '../cloudinary';
import { requireAuth } from '../middlewares/requireAuth';

const router = Router();

const petSchema = z.object({
  name: z.string().trim().min(1, 'nome é obrigatório'),
  species: z.string().trim().min(1, 'espécie é obrigatória'),
  city: z.string().trim().min(1, 'cidade é obrigatória'),
  description: z.string().optional(),
});

// Guarda o arquivo na memória (sem criar nada no disco), limite de 5 MB
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

// Sobe os bytes da imagem para o Cloudinary e devolve a URL pública
function uploadToCloudinary(buffer: Buffer): Promise<string> {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'adotepet' },
      (error, result) => {
        if (error || !result) return reject(error);
        resolve(result.secure_url);
      }
    );
    stream.end(buffer);
  });
}

// Lista pets, com filtros opcionais (?species=dog&city=Erechim), sem diferenciar maiúsculas
router.get('/', async (req, res) => {
  try {
    const { species, city } = req.query;
    const where: Prisma.PetWhereInput = {};

    if (typeof species === 'string' && species) {
      where.species = { equals: species, mode: 'insensitive' };
    }
    if (typeof city === 'string' && city) {
      where.city = { equals: city, mode: 'insensitive' };
    }

    const pets = await prisma.pet.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    res.json(pets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'erro ao buscar pets' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id as string;
    const pet = await prisma.pet.findUnique({ where: { id } });
    if (!pet) {
      return res.status(404).json({ error: 'pet não encontrado' });
    }
    res.json(pet);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'erro ao buscar pet' });
  }
});

// Cadastra pet. Aceita multipart/form-data (campos de texto + arquivo no campo "photo")
router.post('/', requireAuth, upload.single('photo'), async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'SHELTER') {
      return res.status(403).json({ error: 'apenas abrigos podem cadastrar pets' });
    }

    const result = petSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.issues[0].message });
    }

    let photoUrl: string | undefined;
    if (req.file) {
      photoUrl = await uploadToCloudinary(req.file.buffer);
    }

    const pet = await prisma.pet.create({
      data: { ...result.data, photoUrl, shelterId: req.user.id },
    });
    res.status(201).json(pet);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'erro ao cadastrar pet' });
  }
});

// Edita pet. Todos os campos são opcionais; foto nova é opcional
router.put('/:id', requireAuth, upload.single('photo'), async (req, res) => {
  try {
    const id = req.params.id as string;

    if (!req.user) {
      return res.status(401).json({ error: 'não autenticado' });
    }

    const result = petSchema.partial().safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.issues[0].message });
    }

    const pet = await prisma.pet.findUnique({ where: { id } });
    if (!pet) {
      return res.status(404).json({ error: 'pet não encontrado' });
    }

    if (pet.shelterId !== req.user.id) {
      return res.status(403).json({ error: 'você só pode editar seus próprios pets' });
    }

    let photoUrl: string | undefined;
    if (req.file) {
      photoUrl = await uploadToCloudinary(req.file.buffer);
    }

    const updatedPet = await prisma.pet.update({
      where: { id },
      data: { ...result.data, photoUrl },
    });
    res.json(updatedPet);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'erro ao atualizar pet' });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id as string;

    if (!req.user) {
      return res.status(401).json({ error: 'não autenticado' });
    }

    const pet = await prisma.pet.findUnique({ where: { id } });
    if (!pet) {
      return res.status(404).json({ error: 'pet não encontrado' });
    }

    if (pet.shelterId !== req.user.id) {
      return res.status(403).json({ error: 'você só pode deletar seus próprios pets' });
    }

    await prisma.pet.delete({ where: { id } });
    res.json({ message: 'pet deletado com sucesso' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'erro ao deletar pet' });
  }
});

export default router;
