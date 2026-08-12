'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import GuestNameModal from './components/GuestNameModal'
import PhotoUpload from './components/PhotoUpload'
import PhotoGallery from './components/PhotoGallery'
import Ranking from './components/Ranking'
import ChallengesSection from './components/ChallengesSection'

interface Challenge {
  id: string
  title: string
  points: number
  description: string
  image_preview: string
}

export default function Home() {
  const [guestName, setGuestName] = useState<string>('')
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [activeTab, setActiveTab] = useState<'gallery' | 'challenges' | 'ranking'>('gallery')
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  useEffect(() => {
    fetchChallenges()
  }, [])

  async function fetchChallenges() {
    try {
      const { data, error } = await supabase
        .from('challenges')
        .select('*')

      if (error) throw error
      setChallenges(data || [])
    } catch (error) {
      console.error('Erro ao buscar desafios:', error)
    }
  }

  const handleNameSubmit = (name: string) => {
    setGuestName(name)
  }

  const handleUploadSuccess = () => {
    setRefreshTrigger(prev => prev + 1)
  }

  const handleLogout = () => {
    localStorage.removeItem('wedding-guest-name')
    setGuestName('')
  }

  if (!guestName) {
    return <GuestNameModal onNameSubmit={handleNameSubmit} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-pink-600">💍 Nosso Casamento</h1>
            <p className="text-gray-600 text-sm">15 de Agosto de 2024</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-700 font-semibold">Olá, <span className="text-pink-600">{guestName}</span>!</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition text-sm"
            >
              Trocar nome
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Upload Section */}
        {guestName && (
          <PhotoUpload
            challenges={challenges}
            guestName={guestName}
            onUploadSuccess={handleUploadSuccess}
          />
        )}

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-white rounded-lg p-2 shadow-md">
          <button
            onClick={() => setActiveTab('gallery')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
              activeTab === 'gallery'
                ? 'bg-pink-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            📸 Galeria
          </button>
          <button
            onClick={() => setActiveTab('challenges')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
              activeTab === 'challenges'
                ? 'bg-pink-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🎯 Desafios
          </button>
          <button
            onClick={() => setActiveTab('ranking')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
              activeTab === 'ranking'
                ? 'bg-pink-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🏆 Ranking
          </button>
        </div>

        {/* Content */}
        <div key={refreshTrigger}>
          {activeTab === 'gallery' && <PhotoGallery />}
          {activeTab === 'challenges' && <ChallengesSection />}
          {activeTab === 'ranking' && <Ranking />}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-600 text-sm">
        <p>💕 Obrigado por celebrar conosco! 💕</p>
      </footer>
    </div>
  )
}
