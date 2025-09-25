'use server';

import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { z } from 'zod';
import { PlaceHolderImages } from '../placeholder-images';

const createProjectSchema = z.object({
  title: z.string().min(5),
  description: z.string().min(20),
  budgetSanctioned: z.number().positive(),
  location: z.string().min(3),
  status: z.enum(['planning', 'ongoing', 'completed', 'on-hold']),
});

type CreateProjectData = z.infer<typeof createProjectSchema>;

export async function createProject(data: CreateProjectData) {
  try {
    const randomImage = PlaceHolderImages[Math.floor(Math.random() * PlaceHolderImages.length)];

    await addDoc(collection(db, 'projects'), {
      ...data,
      budgetUsed: 0,
      imageURL: randomImage.imageUrl,
      imageHint: randomImage.imageHint,
      timeline: [
        { name: 'Project Created', date: new Date().toISOString() }
      ],
      createdAt: serverTimestamp(),
    });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
