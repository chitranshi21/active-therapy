import { motion } from 'framer-motion'
import { useState } from 'react'

const tools = [
  {
    id: 'reversal-desire',
    name: 'Reversal of Desire',
    icon: '🔥',
    color: 'from-red-400 to-orange-500',
    description: 'Face pain instead of avoiding it',
    whenToUse: 'When you\'re procrastinating or stuck in your comfort zone',
    force: 'Forward Motion',
    emoji: '😰'
  },
  {
    id: 'active-love',
    name: 'Active Love',
    icon: '💗',
    color: 'from-pink-400 to-rose-500',
    description: 'Dissolve resentment and break free from anger',
    whenToUse: 'When you\'re angry at someone or holding a grudge',
    force: 'Outflow',
    emoji: '😤'
  },
  {
    id: 'inner-authority',
    name: 'Inner Authority',
    icon: '👑',
    color: 'from-purple-400 to-indigo-500',
    description: 'Build authentic confidence and self-acceptance',
    whenToUse: 'When you feel insecure or need approval from others',
    force: 'Self-Acceptance',
    emoji: '😟'
  },
  {
    id: 'grateful-flow',
    name: 'Grateful Flow',
    icon: '✨',
    color: 'from-yellow-400 to-amber-500',
    description: 'Combat negative thinking with gratitude',
    whenToUse: 'When you\'re stuck in negative thought spirals',
    force: 'Connection to Source',
    emoji: '😔'
  },
  {
    id: 'jeopardy',
    name: 'Jeopardy',
    icon: '⏳',
    color: 'from-blue-400 to-cyan-500',
    description: 'Create urgency and overcome procrastination',
    whenToUse: 'When you can\'t get yourself to take action',
    force: 'Urgency',
    emoji: '😐'
  }
]

export default function ToolSelector({ onSelectTool }) {
  const [view, setView] = useState('emotion') // 'emotion' or 'browse'

  const emotionMap = {
    'stuck': 'reversal-desire',
    'angry': 'active-love',
    'insecure': 'inner-authority',
    'negative': 'grateful-flow',
    'unmotivated': 'jeopardy'
  }

  const handleEmotionSelect = (emotion) => {
    const toolId = emotionMap[emotion]
    const tool = tools.find(t => t.id === toolId)
    if (tool) {
      onSelectTool(toolId)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent"
          >
            The Tools
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-700"
          >
            Five powerful techniques to transform your problems into courage
          </motion.p>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-full p-1 shadow-lg">
            <button
              onClick={() => setView('emotion')}
              className={`px-6 py-2 rounded-full transition-all ${
                view === 'emotion'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              How I Feel
            </button>
            <button
              onClick={() => setView('browse')}
              className={`px-6 py-2 rounded-full transition-all ${
                view === 'browse'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Browse All
            </button>
          </div>
        </div>

        {/* Emotion-Based Selection */}
        {view === 'emotion' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
              What are you experiencing?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { id: 'stuck', label: "I'm avoiding something", icon: '🚧' },
                { id: 'angry', label: "I'm angry at someone", icon: '😤' },
                { id: 'insecure', label: "I feel insecure", icon: '😟' },
                { id: 'negative', label: "I'm stuck in negative thoughts", icon: '😔' },
                { id: 'unmotivated', label: "I can't get myself to act", icon: '😐' }
              ].map((emotion, index) => (
                <motion.button
                  key={emotion.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleEmotionSelect(emotion.id)}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-5xl">{emotion.icon}</span>
                    <span className="text-lg font-semibold text-gray-800">{emotion.label}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Browse All Tools */}
        {view === 'browse' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {tools.map((tool, index) => (
              <motion.button
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectTool(tool.id)}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 text-left"
              >
                {/* Icon with gradient background */}
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 mx-auto`}>
                  <span className="text-4xl">{tool.icon}</span>
                </div>

                {/* Tool Name */}
                <h3 className="text-2xl font-bold text-gray-800 mb-2 text-center">
                  {tool.name}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-center mb-4">
                  {tool.description}
                </p>

                {/* When to Use */}
                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">When to use:</span><br />
                    {tool.whenToUse}
                  </p>
                </div>

                {/* Force */}
                <div className="text-center">
                  <span className="text-sm font-semibold text-purple-600">
                    Force: {tool.force}
                  </span>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* Attribution */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12 text-sm text-gray-500"
        >
          Based on "The Tools" by Phil Stutz & Barry Michels
        </motion.p>
      </motion.div>
    </div>
  )
}
