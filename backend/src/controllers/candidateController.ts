import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const sanitize = (value: unknown): string | null => {
  if (typeof value !== 'string') return null;
  return value.trim().replace(/<[^>]*>/g, '');
};

export const getSuggestions = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  try {
    const candidates = await prisma.candidate.findMany({
      select: { education: true, workExperience: true },
    });

    const educationSet = new Set<string>();
    const workExperienceSet = new Set<string>();

    for (const c of candidates) {
      if (c.education) educationSet.add(c.education);
      if (c.workExperience) workExperienceSet.add(c.workExperience);
    }

    res.json({
      education: Array.from(educationSet),
      workExperience: Array.from(workExperienceSet),
    });
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
};

export const addCandidate = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const firstName = sanitize(req.body.firstName);
    const lastName = sanitize(req.body.lastName);
    const email = sanitize(req.body.email);
    const phone = sanitize(req.body.phone);
    const address = sanitize(req.body.address);
    const education = sanitize(req.body.education);
    const workExperience = sanitize(req.body.workExperience);

    // Validate required fields
    if (!firstName || !lastName || !email) {
      res
        .status(400)
        .json({ error: 'firstName, lastName and email are required.' });
      return;
    }

    // Validate email format
    if (!EMAIL_REGEX.test(email)) {
      res.status(400).json({ error: 'Invalid email format.' });
      return;
    }

    // Build data object
    const data: any = {
      firstName,
      lastName,
      email,
      phone: phone || null,
      address: address || null,
      education: education || null,
      workExperience: workExperience || null,
      cvFilePath: req.file ? req.file.path : null,
    };

    const candidate = await prisma.candidate.create({ data });

    res.status(201).json(candidate);
  } catch (error: any) {
    // Prisma unique constraint violation
    if (error.code === 'P2002') {
      res
        .status(400)
        .json({ error: 'A candidate with this email already exists.' });
      return;
    }
    console.error('Error creating candidate:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
};
