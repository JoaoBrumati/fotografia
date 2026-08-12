'use client'

import { useEffect, useState } from 'react'

interface GuestNameModalProps {
  onNameSubmit: (name: string) => void
}

export default function GuestNameModal({ onNameSubmit }: GuestNameModalProps) {
  const [name, setName] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Verificar se já tem nome no localStorage
    const savedName = localStorage.getItem('wedding-guest-name')
    if (savedName) {
      onNameSubmit(savedName)
    } else {
      setIsOpen(true)
    }
  }, [onNameSubmit])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim()) {
      localStorage.setItem('wedding-guest-name', name)
      onNameSubmit(name)
      setIsOpen(false)
    } else {
      alert('Por favor, digite seu nome!')
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 shadow-xl">
        <h2 className="text-2xl font-bold mb-2 text-gray-800">💍 Bem-vindo!</h2>
        <p className="text-gray-600 mb-6">Digite seu nome para acessar o site do casamento</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu nome completo"
            autoFocus
            className="w-full px-4 py-3 border-2 border-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 mb-6"
            maxLength={50}
          />
          <button
            type="submit"
            className="w-full bg-pink-500 text-white font-bold py-3 rounded-lg hover:bg-pink-600 transition"
          >
            Entrar 🎉
          </button>
        </form>
      </div>
    </div>
  )
}
