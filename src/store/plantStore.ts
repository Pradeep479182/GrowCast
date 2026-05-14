import { create } from 'zustand'

export interface Plant {
  id: string
  userId: string
  name: string
  scientificName: string
  imageUrl: string
  healthScore: number
  confidence?: number
  description?: string
  wateringSchedule: string
  sunlightNeeds: string
  soilType: string
  diseaseStatus: string
  diseaseConfidence?: number
  careInstructions?: string
  lastWatered: Date
  notes: string
  climateCompatibility: number
  createdAt: Date
}

interface PlantStore {
  plants: Plant[]
  addPlant: (plant: Plant) => void
  removePlant: (id: string) => void
  updatePlant: (id: string, plant: Partial<Plant>) => void
  setPlants: (plants: Plant[]) => void
}

export const usePlantStore = create<PlantStore>((set) => ({
  plants: [],
  addPlant: (plant) => set((state) => ({ plants: [...state.plants, plant] })),
  removePlant: (id) => set((state) => ({
    plants: state.plants.filter((p) => p.id !== id),
  })),
  updatePlant: (id, plant) => set((state) => ({
    plants: state.plants.map((p) => (p.id === id ? { ...p, ...plant } : p)),
  })),
  setPlants: (plants) => set({ plants }),
}))
