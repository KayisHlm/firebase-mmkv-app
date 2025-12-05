import { db } from '@/lib/firebase';
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, onSnapshot, orderBy, query, QueryDocumentSnapshot, serverTimestamp, updateDoc } from 'firebase/firestore';

export type Mahasiswa = {
  id?: string;
  nim: string;
  nama: string;
  createdAt?: number;
};

const col = collection(db, 'users');

export async function createMahasiswa(data: Omit<Mahasiswa, 'id' | 'createdAt'>) {
  await addDoc(col, { ...data, createdAt: serverTimestamp() as any });
}

export async function fetchMahasiswaList(): Promise<Mahasiswa[]> {
  const snap = await getDocs(col);
  const list: Mahasiswa[] = [];
  snap.forEach((d: QueryDocumentSnapshot) => {
    const v = d.data() as Mahasiswa;
    list.push({ id: d.id, ...v });
  });
  return list;
}

export function subscribeMahasiswaList(cb: (items: Mahasiswa[]) => void) {
  const q = query(col, orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snap) => {
    const list: Mahasiswa[] = [];
    snap.forEach((d) => {
      const v = d.data() as Mahasiswa;
      list.push({ id: d.id, ...v });
    });
    cb(list);
  });
}

export async function getMahasiswa(id: string): Promise<Mahasiswa | null> {
  const ref = doc(db, 'users', id);
  const d = await getDoc(ref);
  if (!d.exists()) return null;
  const v = d.data() as Mahasiswa;
  return { id: d.id, ...v };
}

export async function updateMahasiswa(id: string, data: Partial<Omit<Mahasiswa, 'id'>>) {
  const ref = doc(db, 'users', id);
  await updateDoc(ref, { ...data });
}

export async function deleteMahasiswa(id: string) {
  const ref = doc(db, 'users', id);
  await deleteDoc(ref);
}
