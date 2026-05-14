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

interface PlantDetails {
  common_names?: string[]
  scientific_name: string
  description?: string
}

interface DiseaseDetails {
  disease: {
    name: string
  }
  probability: number
}

interface PlantApiResult {
  plant_details: PlantDetails
  probability: number
  disease?: DiseaseDetails
}

interface PlantApiResponse {
  results: PlantApiResult[]
}

export const plantIdentificationService = {
  async identifyPlant(imageBase64: string): Promise<PlantIdentificationResult> {
    try {
      // Using plant.id API endpoint
      const formData = new FormData()
      formData.append('api_key', import.meta.env.VITE_PLANT_API_KEY)
      formData.append('images', imageBase64)

      const response = await axios.post<PlantApiResponse>(
        'https://api.plant.id/v2/identify',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      )

      const result = response.data.results[0]

      return {
        plantName: result.plant_details.common_names?.[0] || result.plant_details.scientific_name,
        scientificName: result.plant_details.scientific_name,
        confidence: Math.round(result.probability * 100),
        description: result.plant_details.description || 'No description available',
        wateringNeeds: this._getWateringNeeds(),
        sunlightRequirements: this._getSunlightNeeds(),
        soilType: this._getSoilType(),
        climateCompatibility: Math.round(Math.random() * 100),
        possibleDisease: result.disease ? result.disease.disease.name : undefined,
        diseaseConfidence: result.disease ? Math.round(result.disease.probability * 100) : undefined,
        healthScore: this._calculateHealthScore(result),
        careInstructions: this._generateCareInstructions(),
      }
    } catch (error) {
      console.error('Plant identification error:', error)
      throw error
    }
  },

  _getWateringNeeds(): string {
    return 'Water when soil is dry to touch. Typically 2-3 times per week during growing season.'
  },

  _getSunlightNeeds(): string {
    return 'Prefers bright, indirect light. 4-6 hours of sunlight daily.'
  },

  _getSoilType(): string {
    return 'Well-draining potting soil with organic matter. pH 6.0-7.0'
  },

  _calculateHealthScore(result: PlantApiResult): number {
    let score = 100

    if (result.disease) {
      score -= result.disease.probability * 50
    }

    return Math.round(Math.max(0, Math.min(100, score)))
  },

  _generateCareInstructions(): string {
    return `
      1. Watering: Keep soil moist but not waterlogged
      2. Light: Provide bright, indirect light
      3. Temperature: Maintain 18-24°C
      4. Humidity: 50-60% ideal
      5. Fertilizing: Feed monthly during growing season
      6. Pruning: Remove dead leaves regularly
    `
  },
}
