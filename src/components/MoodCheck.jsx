import { motion } from 'framer-motion'
import { useState } from 'react'

const moods = [
  { emoji: '😤', label: 'Angry', value: 1, color: 'from-red-400 to-red-600' },
  { emoji: '😔', label: 'Hurt', value: 2, color: 'from-orange-400 to-orange-600' },
  { emoji: '😟', label: 'Anxious', value: 3, color: 'from-yellow-400 to-yellow-600' },
  { emoji: '😐', label: 'Neutral', value: 4, color: 'from-gray-400 to-gray-600' },
  { emoji: '🙂', label: 'Calm', value: 5, color: 'from-blue-400 to-blue-600' },
  { emoji: '😊', label: 'Peaceful', value: 6, color: 'from-green-400 to-green-600' },
]

export default function MoodCheck({ title, onComplete }) {
  const [selected, setSelected] = useState(null)

  const handleSelect = (mood) => {
    setSelected(mood)
    setTimeout(() => {
      onComplete(mood)
    }, 500)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full"
      >
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          {title}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {moods.map((mood, index) => (
            <motion.button
              key={mood.value}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSelect(mood)}
              className={`
                p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all
                ${selected?.value === mood.value ? 'ring-4 ring-rose-400 ring-offset-2' : ''}
              `}
            >
              <div className="text-6xl mb-3">{mood.emoji}</div>
              <div className="text-lg font-semibold text-gray-700">{mood.label}</div>
            </motion.button>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-8 text-gray-500"
        >
          Select the emotion that best describes how you feel
        </motion.p>
      </motion.div>
    </div>
  )
}
