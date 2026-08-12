'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Image from 'next/image'

interface Photo {
  id: string
  guest_name: string
  caption: string
  image_url: string
  uploaded_at: string
  challenge_id: string | null
}

export default function PhotoGallery() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPhotos()
    const channel = supabase
      .channel('photos-changes')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'photos' },
        (payload) => {
          setPhotos(prev => [payload.new as Photo, ...prev])
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  async function fetchPhotos() {
    try {
      const { data, error } = await supabase
        .from('photos')
        .select('*')
        .order('uploaded_at', { ascending: false })
        .limit(50)

      if (error) throw error
      setPhotos(data || [])
    } catch (error) {
      console.error('Erro ao buscar fotos:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="flex justify-center items-center p-8">Carregando fotos...</div>
  }

  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-gray-500">
        <p className="text-lg">Nenhuma foto ainda!</p>
        <p className="text-sm">Seja o primeiro a postar 📸</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {photos.map((photo) => (
        <div key={photo.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
          <div className="relative w-full h-60">
            <Image
              src={photo.image_url}
              alt={photo.caption}
              fill
              className="object-cover"
            />
          </div>
          <div className="p-4">
            <p className="font-semibold text-sm text-gray-800">{photo.guest_name}</p>
            <p className="text-gray-600 text-sm mt-2">{photo.caption}</p>
            <p className="text-xs text-gray-400 mt-2">
              {new Date(photo.uploaded_at).toLocaleDateString('pt-BR')}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
