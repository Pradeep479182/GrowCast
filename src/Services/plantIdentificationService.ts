import axios from 'axios'

interface PlantIdentificationResult {
  plantName: string
  scientificName: string
  confidence: number
  description: string
  wateringNeeds: string
  sunlightRequirements: string
  soilType: string
  climateCompatibility: number
  possibleDisease?: string
  diseaseConfidence?: number
  healthScore: number
  careInstructions: string
}

interface LocalizedDetails {
  value?: string
}

interface PlantSuggestion {
  name: string
  probability: number
  details?: {
    common_names?: string[] | null
    description?: LocalizedDetails | string | null
    watering?: {
      min?: number
      max?: number
    } | null
  }
}

interface DiseaseSuggestion {
  name: string
  probability: number
  details?: {
    description?: LocalizedDetails | string | null
    treatment?: {
      biological?: string[]
      chemical?: string[]
      prevention?: string[]
    } | null
  }
}

interface PlantIdV3Response {
  result?: {
    is_plant?: {
      binary: boolean
      probability: number
    }
    classification?: {
      suggestions?: PlantSuggestion[]
    }
    is_healthy?: {
      binary: boolean
      probability: number
    }
    disease?: {
      suggestions?: DiseaseSuggestion[]
    }
  }
}

const PLANT_ID_API_BASE = 'https://plant.id/api/v3'

export const plantIdentificationService = {
  async identifyPlant(imageBase64: string): Promise<PlantIdentificationResult> {
    try {
      const apiKey = import.meta.env.VITE_PLANT_API_KEY
      if (!apiKey) {
        throw new Error('Plant.id API key is missing. Add VITE_PLANT_API_KEY to .env and restart Vite.')
      }

      const image = this._stripDataUrlPrefix(imageBase64)
      const response = await axios.post<PlantIdV3Response>(
        `${PLANT_ID_API_BASE}/identification`,
        {
          images: [image],
          health: 'all',
          similar_images: false,
        },
        {
          headers: {
            'Api-Key': apiKey,
            'Content-Type': 'application/json',
          },
          params: {
            details: 'common_names,description,watering',
            disease_details: 'description,treatment',
            language: 'en',
          },
        }
      )

      const result = response.data.result
      if (!result?.is_plant?.binary) {
        throw new Error('Plant.id could not detect a plant in this image. Try a closer, sharper photo of one plant.')
      }

      const plant = result.classification?.suggestions?.[0]
      if (!plant) {
        throw new Error('Plant.id did not return a plant match. Try another photo with better lighting.')
      }

      const disease = result.disease?.suggestions?.[0]
      const isHealthy = result.is_healthy?.binary ?? !disease
      const diseaseConfidence = disease ? Math.round(disease.probability * 100) : undefined
      const possibleDisease = !isHealthy && disease ? disease.name : undefined

      return {
        plantName: plant.details?.common_names?.[0] || plant.name,
        scientificName: plant.name,
        confidence: Math.round(plant.probability * 100),
        description: this._getTextValue(plant.details?.description) || 'No description available',
        wateringNeeds: this._getWateringNeeds(plant),
        sunlightRequirements: this._getSunlightNeeds(),
        soilType: this._getSoilType(),
        climateCompatibility: Math.round(Math.random() * 100),
        possibleDisease,
        diseaseConfidence,
        healthScore: this._calculateHealthScore(result.is_healthy?.probability, disease),
        careInstructions: possibleDisease
          ? this._generateDiseaseCareInstructions(disease)
          : this._generateCareInstructions(),
      }
    } catch (error) {
      console.error('Plant identification error:', error)
      throw new Error(this._getApiErrorMessage(error))
    }
  },

  _stripDataUrlPrefix(imageBase64: string): string {
    return imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64
  },

  _getTextValue(value?: LocalizedDetails | string | null): string | undefined {
    if (!value) return undefined
    if (typeof value === 'string') return value
    return value.value
  },

  _getWateringNeeds(plant: PlantSuggestion): string {
    const min = plant.details?.watering?.min
    const max = plant.details?.watering?.max

    if (typeof min === 'number' && typeof max === 'number') {
      return `Water about ${min}-${max} times per week, then adjust based on soil moisture.`
    }

    return 'Water when the top layer of soil is dry to touch. Avoid waterlogged soil.'
  },

  _getSunlightNeeds(): string {
    return 'Prefers bright, indirect light. Avoid harsh midday sun if leaves are stressed.'
  },

  _getSoilType(): string {
    return 'Use well-draining potting soil with organic matter. Keep the pot drainage clear.'
  },

  _calculateHealthScore(healthyProbability?: number, disease?: DiseaseSuggestion): number {
    if (typeof healthyProbability === 'number') {
      return Math.round(Math.max(0, Math.min(100, healthyProbability * 100)))
    }

    if (disease) {
      return Math.round(Math.max(0, Math.min(100, 100 - disease.probability * 50)))
    }

    return 100
  },

  _generateDiseaseCareInstructions(disease?: DiseaseSuggestion): string {
    const treatment = disease?.details?.treatment
    const steps = [
      ...(treatment?.prevention || []),
      ...(treatment?.biological || []),
      ...(treatment?.chemical || []),
    ]

    if (steps.length === 0) {
      return [
        '1. Take a closer photo of the affected leaf or stem and scan again for a stronger diagnosis.',
        '2. Isolate the plant from nearby plants.',
        '3. Remove dead, yellow, or badly damaged leaves with clean tools.',
        '4. Check soil moisture and avoid overwatering.',
        '5. Improve airflow and keep leaves dry.',
        '6. Monitor the plant every 2-3 days for new symptoms.',
      ].join('\n')
    }

    return steps.map((step, index) => `${index + 1}. ${step}`).join('\n')
  },

  _generateCareInstructions(): string {
    return [
      '1. Water only when the top soil begins to dry.',
      '2. Keep the plant in bright, indirect light.',
      '3. Remove dead leaves and debris from the pot.',
      '4. Check the underside of leaves for pests once a week.',
      '5. Improve airflow around the plant.',
    ].join('\n')
  },

  _getApiErrorMessage(error: unknown): string {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status
      const data = error.response?.data as { message?: string; detail?: string; error?: string } | undefined
      const apiMessage = data?.message || data?.detail || data?.error

      if (status === 401 || status === 403) {
        return 'Plant.id rejected the API key. Create/check your Kindwise API key and update VITE_PLANT_API_KEY.'
      }

      if (status === 402 || status === 429) {
        return 'Plant.id API limit or credits are finished. Check your Kindwise admin usage/plan.'
      }

      if (apiMessage) {
        return `Plant.id API error: ${apiMessage}`
      }

      if (status) {
        return `Plant.id API request failed with status ${status}.`
      }

      return 'Plant.id API request failed. Check internet connection or browser CORS/network errors.'
    }

    return error instanceof Error ? error.message : 'Failed to identify plant.'
  },
}
