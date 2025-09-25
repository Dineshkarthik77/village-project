'use server';

import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut as firebaseSignOut
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { z } from 'zod';

const signupSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email(),
  password: z.string().min(6),
  skills: z.string().optional(),
  interests: z.string().optional(),
});

type SignupData = z.infer<typeof signupSchema>;

export async function signUpWithEmail(data: SignupData) {
  try {
    // This part of the Firebase Auth SDK can be run on the server
    // but it is generally recommended to be run on the client.
    // However, to keep this as a server action as requested by the architectural pattern
    // we will call it here. Be aware of potential limitations or best practice shifts.
    const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
    const user = userCredential.user;

    const skillsArray = data.skills?.split(',').map(s => s.trim()).filter(Boolean) || [];
    const interestsArray = data.interests?.split(',').map(i => i.trim()).filter(Boolean) || [];

    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      name: data.name,
      email: data.email,
      phone: data.phone,
      points: 0,
      role: 'user',
      skills: skillsArray,
      interests: interestsArray,
    });

    return { success: true, userId: user.uid };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}


export async function signInWithEmail(email: string, password: string) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return { success: true, userId: userCredential.user.uid };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function signOut() {
    try {
        await firebaseSignOut(auth);
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}
