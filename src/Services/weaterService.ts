import axios from 'axios'

const OPENWEATHER_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const WEATHER_API_BASE = 'https://api.openweathermap.org/data/2.5'

export interface WeatherData {
  temp: number
  feelsLike: number
  humidity: number
  pressure: number
  windSpeed: number
  description: string
  icon: string
  city: string
  alerts?: WeatherAlert[]
}

export interface WeatherAlert {
  type: 'heat' | 'cold' | 'rain' | 'wind'
  severity: 'low' | 'medium' | 'high'
  message: string
}

interface OpenWeatherCurrentResponse {
  main: {
    temp: number
    feels_like: number
    humidity: number
    pressure: number
  }
  wind: {
    speed: number
  }
  weather: Array<{
    main: string
    icon: string
  }>
  name: string
}

interface OpenWeatherForecastResponse {
  list: unknown[]
}

export const weatherService = {
  async getCurrentWeather(lat: number, lon: number): Promise<WeatherData> {
    if (!OPENWEATHER_API_KEY) {
      throw new Error('OpenWeather API key is missing')
    }

    try {
      const response = await axios.get<OpenWeatherCurrentResponse>(`${WEATHER_API_BASE}/weather`, {
        params: {
          lat,
          lon,
          appid: OPENWEATHER_API_KEY,
          units: 'metric',
        },
      })

      const data = response.data
      const alerts = this.generateWeatherAlerts(data)

      return {
        temp: Math.round(data.main.temp),
        feelsLike: Math.round(data.main.feels_like),
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        windSpeed: Math.round(data.wind.speed * 3.6), // Convert to km/h
        description: data.weather[0].main,
        icon: data.weather[0].icon,
        city: data.name,
        alerts,
      }
    } catch (error) {
      console.error('Weather fetch error:', error)
      throw error
    }
  },

  async getCurrentWeatherByCity(city: string): Promise<WeatherData> {
    if (!OPENWEATHER_API_KEY) {
      throw new Error('OpenWeather API key is missing')
    }

    try {
      const response = await axios.get<OpenWeatherCurrentResponse>(`${WEATHER_API_BASE}/weather`, {
        params: {
          q: city,
          appid: OPENWEATHER_API_KEY,
          units: 'metric',
        },
      })

      const data = response.data
      const alerts = this.generateWeatherAlerts(data)

      return {
        temp: Math.round(data.main.temp),
        feelsLike: Math.round(data.main.feels_like),
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        windSpeed: Math.round(data.wind.speed * 3.6),
        description: data.weather[0].main,
        icon: data.weather[0].icon,
        city: data.name,
        alerts,
      }
    } catch (error) {
      console.error('Weather city fetch error:', error)
      throw error
    }
  },

  async getForecast(lat: number, lon: number): Promise<unknown[]> {
    if (!OPENWEATHER_API_KEY) {
      throw new Error('OpenWeather API key is missing')
    }

    try {
      const response = await axios.get<OpenWeatherForecastResponse>(`${WEATHER_API_BASE}/forecast`, {
        params: {
          lat,
          lon,
          appid: OPENWEATHER_API_KEY,
          units: 'metric',
        },
      })

      return response.data.list
    } catch (error) {
      console.error('Forecast fetch error:', error)
      throw error
    }
  },

  generateWeatherAlerts(weatherData: OpenWeatherCurrentResponse): WeatherAlert[] {
    const alerts: WeatherAlert[] = []
    const temp = weatherData.main.temp
    const humidity = weatherData.main.humidity
    const windSpeed = weatherData.wind.speed

    if (temp > 35) {
      alerts.push({
        type: 'heat',
        severity: 'high',
        message: '🔥 High heat warning: Consider providing shade for sensitive plants',
      })
    } else if (temp > 30) {
      alerts.push({
        type: 'heat',
        severity: 'medium',
        message: '☀️ Warm weather: Increase watering frequency',
      })
    }

    if (temp < 5) {
      alerts.push({
        type: 'cold',
        severity: 'high',
        message: '❄️ Frost warning: Bring indoor plants inside',
      })
    } else if (temp < 10) {
      alerts.push({
        type: 'cold',
        severity: 'medium',
        message: '🌡️ Cold weather: Reduce watering',
      })
    }

    if (windSpeed > 20) {
      alerts.push({
        type: 'wind',
        severity: 'high',
        message: '💨 Strong winds: Secure delicate plants',
      })
    }

    if (humidity > 80) {
      alerts.push({
        type: 'rain',
        severity: 'medium',
        message: '🌧️ High humidity: Watch for fungal diseases',
      })
    }

    return alerts
  },
}
