import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Button from '@/Components/Button'
import Card from '@/Components/Card'
import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const LanguageSettings: React.FC = () => {
  const navigate = useNavigate()
  const { i18n } = useTranslation()

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'ta', name: 'தமிழ்' },
  ]

  const handleLanguageChange = (langCode: string) => {
    i18n.changeLanguage(langCode)
    localStorage.setItem('language', langCode)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-eco-light dark:bg-eco-dark p-6"
    >
      <header className="mb-8 flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={() => navigate('/profile')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="heading-md">Language Settings</h1>
      </header>

      <div className="max-w-2xl mx-auto">
        <Card>
          <div className="space-y-4">
            {languages.map((lang) => (
              <motion.button
                key={lang.code}
                whileHover={{ scale: 1.02 }}
                onClick={() => handleLanguageChange(lang.code)}
                className={`w-full p-4 rounded-lg border-2 transition-all ${
                  i18n.language === lang.code
                    ? 'border-eco-green bg-eco-green/10'
                    : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                <p className="font-semibold">{lang.name}</p>
              </motion.button>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  )
}

export default LanguageSettings