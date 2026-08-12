'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

interface Rank {
  id: string
  guest_name: string
  total_points: number
  last_updated: string
}

export default function Ranking() {
  const [rankings, setRankings] = useState<Rank[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRankings()
    const interval = setInterval(fetchRankings, 5000) // Atualiza a cada 5 segundos

    const channel = supabase
      .channel('rankings-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'rankings' },
        () => {
          fetchRankings()
        }
      )
      .subscribe()

    return () => {
      clearInterval(interval)
      supabase.removeChannel(channel)
    }
  }, [])

  async function fetchRankings() {
    try {
      const { data, error } = await supabase
        .from('rankings')
        .select('*')
        .order('total_points', { ascending: false })
        .limit(10)

      if (error) throw error
      setRankings(data || [])
    } catch (error) {
      console.error('Erro ao buscar ranking:', error)
    } finally {
      setLoading(false)
    }
  }

  const getMedalEmoji = (position: number) => {
    switch (position) {
      case 0:
        return '🥇'
      case 1:
        return '🥈'
      case 2:
        return '🥉'
      default:
        return `${position + 1}º`
    }
  }

  if (loading) {
    return <div className="flex justify-center items-center p-8">Carregando ranking...</div>
  }

  if (rankings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-gray-500">
        <p className="text-lg">Nenhuma pontuação ainda!</p>
        <p className="text-sm">Comece a completar conquistas 🎯</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">🏆 Ranking de Pontos</h2>

      <div className="space-y-2">
        {rankings.map((rank, index) => (
          <div
            key={rank.id}
            className={`flex items-center justify-between p-4 rounded-lg ${
              index === 0
                ? 'bg-yellow-100 border-2 border-yellow-400'
                : index === 1
                ? 'bg-gray-100 border-2 border-gray-400'
                : index === 2
                ? 'bg-orange-100 border-2 border-orange-400'
                : 'bg-gray-50 border border-gray-200'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold">{getMedalEmoji(index)}</span>
              <span className="font-semibold text-lg text-gray-800">{rank.guest_name}</span>
            </div>
            <span className="text-2xl font-bold text-pink-600">{rank.total_points}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
