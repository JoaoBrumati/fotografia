'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

interface Challenge {
  id: string
  title: string
  description: string
  points: number
  image_preview: string
}

export default function ChallengesSection() {
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchChallenges()
  }, [])

  async function fetchChallenges() {
    try {
      const { data, error } = await supabase
        .from('challenges')
        .select('*')
        .order('points', { ascending: false })

      if (error) throw error
      setChallenges(data || [])
    } catch (error) {
      console.error('Erro ao buscar desafios:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="flex justify-center items-center p-8">Carregando desafios...</div>
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">🎯 Cata Conquistas</h2>
      <p className="text-gray-600 mb-6">Complete os desafios e ganhe pontos! Quanto mais pontos, melhor sua posição no ranking 🏆</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {challenges.map((challenge) => (
          <div key={challenge.id} className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-4 border-2 border-pink-200 hover:shadow-lg transition">
            <div className="text-5xl mb-2">{challenge.image_preview}</div>
            <h3 className="font-bold text-gray-800 mb-2">{challenge.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{challenge.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-pink-600">+{challenge.points} pts</span>
              <span className="text-2xl">✅</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
