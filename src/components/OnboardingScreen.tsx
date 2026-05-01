'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import type { UserInfo } from '@/types/assessment'

interface Props {
  onComplete: (info: UserInfo) => void
}

export default function OnboardingScreen({ onComplete }: Props) {
  const [form, setForm] = useState<UserInfo>({
    firstName: '',
    organisation: '',
    role: '',
  })

  const isValid =
    form.firstName.trim() &&
    form.organisation.trim() &&
    form.role.trim()

  const inputClass =
    'w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 transition-all'
  const inputStyle = {
    backgroundColor: 'var(--bg-input)',
    borderColor: 'var(--border)',
    color: 'var(--text-primary)',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-screen px-6 pt-14"
    >
      <div className="max-w-lg mx-auto w-full">
        <h2
          className="text-3xl font-bold text-center mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          Tell us about yourself
        </h2>
        <p className="text-center mb-8" style={{ color: 'var(--text-secondary)' }}>
          Your results stay in your browser.
        </p>

        <div className="space-y-4">
          {[
            { key: 'firstName', label: 'First name', type: 'text', placeholder: 'Alex' },
            { key: 'organisation', label: 'Organisation', type: 'text', placeholder: 'Your organisation' },
            { key: 'role', label: 'Role / job title', type: 'text', placeholder: 'e.g. Development Director' },
          ].map(field => (
            <div key={field.key}>
              <label
                className="block text-sm font-medium mb-1"
                style={{ color: 'var(--text-secondary)' }}
              >
                {field.label}
              </label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                value={form[field.key as keyof UserInfo]}
                onChange={e =>
                  setForm(prev => ({ ...prev, [field.key]: e.target.value }))
                }
                className={inputClass}
                style={inputStyle}
              />
            </div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: isValid ? 1.02 : 1 }}
          whileTap={{ scale: isValid ? 0.98 : 1 }}
          onClick={() => isValid && onComplete(form)}
          disabled={!isValid}
          className="w-full mt-8 py-4 rounded-full font-bold transition-all"
          style={{
            backgroundColor: isValid ? 'var(--amber)' : 'var(--border)',
            color: isValid ? 'var(--navy)' : 'var(--text-secondary)',
            cursor: isValid ? 'pointer' : 'not-allowed',
          }}
        >
          Continue
        </motion.button>
      </div>
    </motion.div>
  )
}
