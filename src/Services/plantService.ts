import {
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  Timestamp,
} from 'firebase/firestore'
import { requireFirestore, requireFirebaseStorage } from './firebaseConfig'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import type { Plant } from '@/store/plantStore'

type DiaryEntryData = Record<string, unknown>

export const plantService = {
  async uploadPlantImage(file: File, userId: string): Promise<string> {
    const storage = requireFirebaseStorage()
    const fileName = `${userId}/${Date.now()}-${file.name}`
    const storageRef = ref(storage, `plant-images/${fileName}`)
    await uploadBytes(storageRef, file)
    return getDownloadURL(storageRef)
  },

  async addPlant(userId: string, plantData: Omit<Plant, 'id' | 'userId' | 'createdAt'>) {
    const db = requireFirestore()
    const docRef = await addDoc(collection(db, 'plants'), {
      ...plantData,
      userId,
      createdAt: Timestamp.now(),
    })

    return docRef.id
  },

  async getUserPlants(userId: string): Promise<Plant[]> {
    const db = requireFirestore()
    const q = query(collection(db, 'plants'), where('userId', '==', userId))
    const snapshot = await getDocs(q)

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      lastWatered: doc.data().lastWatered?.toDate() || new Date(),
    })) as Plant[]
  },

  async getPlant(plantId: string): Promise<Plant | null> {
    const db = requireFirestore()
    const docRef = doc(db, 'plants', plantId)
    const snapshot = await getDoc(docRef)

    if (!snapshot.exists()) return null

    return {
      id: snapshot.id,
      ...snapshot.data(),
      createdAt: snapshot.data().createdAt?.toDate() || new Date(),
      lastWatered: snapshot.data().lastWatered?.toDate() || new Date(),
    } as Plant
  },

  async updatePlant(plantId: string, data: Partial<Plant>) {
    const db = requireFirestore()
    await updateDoc(doc(db, 'plants', plantId), data)
  },

  async deletePlant(plantId: string) {
    const db = requireFirestore()
    await deleteDoc(doc(db, 'plants', plantId))
  },

  async addDiaryEntry(userId: string, plantId: string, entry: DiaryEntryData) {
    const db = requireFirestore()
    const docRef = await addDoc(collection(db, 'diary'), {
      userId,
      plantId,
      ...entry,
      createdAt: Timestamp.now(),
    })

    return docRef.id
  },

  async getDiaryEntries(userId: string, plantId?: string) {
    const db = requireFirestore()
    let q = query(collection(db, 'diary'), where('userId', '==', userId))

    if (plantId) {
      q = query(collection(db, 'diary'), 
        where('userId', '==', userId),
        where('plantId', '==', plantId)
      )
    }

    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
    }))
  },
}
