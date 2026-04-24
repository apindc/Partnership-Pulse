'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import type { Sector } from '@/types/assessment'

interface Props {
  onSelect: (sector: Sector) => void
}

export default function SectorSelection({ onSelect }: Props) {
  const [selected, setSelected] = useState<Sector | null>(null)

  const handleSelect = (sector: Sector) => {
    setSelected(sector)
    setTimeout(() => onSelect(sector), 400)
  }

  const sectors = [
    {
      id: 'public' as Sector,
      title: 'Public Sector',
      description: 'Local authority, government agency, Homes England, housing association',
      icon: '🏛️',
    },
    {
      id: 'private' as Sector,
      title: 'Private Sector',
      description: 'Developer, housebuilder, real estate investor, fund manager',
      icon: '🏗️',
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-screen px-6 pt-14"
    >
      <div className="max-w-2xl mx-auto w-full">
        <h2
          className="text-3xl font-bold text-center mb-3"
          style={{ color: 'var(--text-primary)' }}
        >
          Which sector do you work in?
        </h2>
        <p className="text-center mb-10" style={{ color: 'var(--text-secondary)' }}>
          Your assessment will be calibrated to test your understanding of the other side&apos;s world.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sectors.map((sector, i) => (
            <motion.button
              key={sector.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(sector.id)}
              className="p-8 rounded-2xl text-left border-2 transition-all"
              style={{
                backgroundColor: selected === sector.id ? 'var(--amber-light)' : 'var(--bg-card)',
                borderColor: selected === sector.id ? 'var(--amber)' : 'var(--border)',
              }}
            >
              <div className="text-4xl mb-4">{sector.icon}</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                {sector.title}
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {sector.description}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
