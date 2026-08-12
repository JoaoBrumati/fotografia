'use client'

import { useState, useRef } from 'react'
import { supabase } from '@/lib/supabase'

interface Challenge {
  id: string
  title: string
  points: number
}

interface PhotoUploadProps {
  challenges: Challenge[]
  guestName: string
  onUploadSuccess: () => void
}

export default function PhotoUpload({ challenges, guestName, onUploadSuccess }: PhotoUploadProps) {
  const [caption, setCaption] = useState('')
  const [selectedChallenge, setSelectedChallenge] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [preview, setPreview] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!preview || !caption.trim()) {
      alert('Preencha todos os campos!')
      return
    }

    setLoading(true)
    try {
      // Upload da imagem para Supabase Storage
      const fileName = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}.jpg`
      const { error: uploadError, data } = await supabase.storage
        .from('wedding-photos')
        .upload(fileName, preview)

      if (uploadError) throw uploadError

      // Get public URL
      const { data: publicData } = supabase.storage
        .from('wedding-photos')
        .getPublicUrl(fileName)

      // Insira a foto no banco de dados
      const { error: dbError } = await supabase
        .from('photos')
        .insert({
          guest_name: guestName,
          caption: caption,
          image_url: publicData.publicUrl,
          challenge_id: selectedChallenge || null
        })

      if (dbError) throw dbError

      // Se foi uma conquista, adicione pontos
      if (selectedChallenge) {
        const challenge = challenges.find(c => c.id === selectedChallenge)
        if (challenge) {
          const { data: existingRanking } = await supabase
            .from('rankings')
            .select('total_points')
            .eq('guest_name', guestName)
            .single()

          if (existingRanking) {
            await supabase
              .from('rankings')
              .update({ total_points: existingRanking.total_points + challenge.points })
              .eq('guest_name', guestName)
          } else {
            await supabase
              .from('rankings')
              .insert({ guest_name: guestName, total_points: challenge.points })
          }
        }
      }

      setCaption('')
      setSelectedChallenge('')
      setPreview('')
      if (fileInputRef.current) fileInputRef.current.value = ''
      onUploadSuccess()
      alert('Foto postada com sucesso! 🎉')
    } catch (error) {
      console.error('Erro ao fazer upload:', error)
      alert('Erro ao postar a foto. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">📸 Poste sua Foto</h2>

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">Foto</label>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          capture="environment"
          className="block w-full text-sm border border-gray-300 rounded-lg p-2"
        />
        {preview && (
          <div className="mt-4 relative w-full h-48">
            <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-lg" />
          </div>
        )}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">Legenda</label>
        <input
          type="text"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Descreva sua foto..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          maxLength={200}
        />
        <p className="text-xs text-gray-400 mt-1">{caption.length}/200</p>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">Cata Conquista (Opcional)</label>
        <select
          value={selectedChallenge}
          onChange={(e) => setSelectedChallenge(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="">-- Sem conquista --</option>
          {challenges.map((challenge) => (
            <option key={challenge.id} value={challenge.id}>
              {challenge.title} (+{challenge.points} pts)
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={loading || !preview}
        className="w-full bg-pink-500 text-white font-bold py-2 rounded-lg hover:bg-pink-600 disabled:bg-gray-400 transition"
      >
        {loading ? 'Postando...' : 'Postar Foto 📤'}
      </button>
    </form>
  )
}
