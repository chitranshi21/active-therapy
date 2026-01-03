import { motion } from 'framer-motion'

const getMoodEmoji = (mood) => {
  const emojiMap = {
    1: '😤', 2: '😔', 3: '😟', 4: '😐', 5: '🙂', 6: '😊'
  }
  return emojiMap[mood?.value] || '😐'
}

const getMoodLabel = (mood) => {
  return mood?.label || 'Unknown'
}

const toolInfo = {
  'reversal-desire': {
    force: 'Forward Motion',
    color: 'from-red-50 to-orange-50',
    textColor: 'text-red-700',
    gradientColor: 'from-red-500 to-orange-500',
    description: 'By moving toward pain instead of avoiding it, you break through the invisible barrier that keeps you trapped.',
    positiveMessage: 'You chose to face pain instead of running from it. This is true courage.'
  },
  'active-love': {
    force: 'Outflow',
    color: 'from-purple-50 to-pink-50',
    textColor: 'text-purple-700',
    gradientColor: 'from-pink-500 to-rose-500',
    description: 'Outflow expands your consciousness beyond yourself. By actively sending love outward, you break the cycle of rumination.',
    positiveMessage: 'By choosing to send love outward, you\'ve freed yourself from the mental maze of anger.'
  },
  'inner-authority': {
    force: 'Self-Acceptance',
    color: 'from-purple-50 to-indigo-50',
    textColor: 'text-purple-700',
    gradientColor: 'from-purple-500 to-indigo-500',
    description: 'When you accept all parts of yourself — including your Shadow — you gain authority that no one can take from you.',
    positiveMessage: 'By integrating your Shadow, you\'ve claimed your authentic power.'
  },
  'grateful-flow': {
    force: 'Connection to Source',
    color: 'from-yellow-50 to-amber-50',
    textColor: 'text-yellow-700',
    gradientColor: 'from-yellow-500 to-amber-500',
    description: 'The Grateful Flow connects you to the abundance of the universe, dissolving negative thinking.',
    positiveMessage: 'You\'ve activated gratitude and connected to something larger than yourself.'
  },
  'jeopardy': {
    force: 'Urgency',
    color: 'from-blue-50 to-cyan-50',
    textColor: 'text-blue-700',
    gradientColor: 'from-blue-500 to-cyan-500',
    description: 'By confronting your mortality, you create the willpower to act now instead of procrastinating.',
    positiveMessage: 'You\'ve created urgency. Now use this feeling — don\'t let it fade.'
  }
}

export default function Reflection({ tool, moodBefore, moodAfter, onRestart }) {
  const improvement = moodAfter && moodBefore ? moodAfter.value - moodBefore.value : null
  const info = toolInfo[tool] || toolInfo['active-love']
  const hasMoodTracking = moodBefore && moodAfter

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full"
      >
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-bold text-center mb-12 text-gray-800"
        >
          {hasMoodTracking ? 'Your Journey' : 'Tool Complete'}
        </motion.h2>

        {/* Before and After (only for tools with mood tracking) */}
        {hasMoodTracking && (
          <div className="flex items-center justify-center gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center"
            >
              <div className="text-sm uppercase tracking-wide text-gray-500 mb-3">Before</div>
              <div className="text-6xl mb-2">{getMoodEmoji(moodBefore)}</div>
              <div className="text-lg font-semibold text-gray-700">{getMoodLabel(moodBefore)}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="text-4xl"
            >
              →
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col items-center"
            >
              <div className="text-sm uppercase tracking-wide text-gray-500 mb-3">After</div>
              <div className="text-6xl mb-2">{getMoodEmoji(moodAfter)}</div>
              <div className="text-lg font-semibold text-gray-700">{getMoodLabel(moodAfter)}</div>
            </motion.div>
          </div>
        )}

        {/* Insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: hasMoodTracking ? 1.0 : 0.4 }}
          className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 mb-8 shadow-lg text-center"
        >
          {hasMoodTracking && improvement !== null ? (
            <>
              {improvement > 0 && (
                <>
                  <div className="text-5xl mb-4">🌟</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">You're feeling better!</h3>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {info.positiveMessage}
                  </p>
                </>
              )}

              {improvement === 0 && (
                <>
                  <div className="text-5xl mb-4">💭</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Progress takes time</h3>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Healing isn't always instant. The fact that you practiced this tool
                    is already making a difference. Try using it regularly.
                  </p>
                </>
              )}

              {improvement < 0 && (
                <>
                  <div className="text-5xl mb-4">🤗</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">That's okay</h3>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Sometimes emotions surface during the process. Be gentle with yourself.
                    This tool works best with regular practice.
                  </p>
                </>
              )}
            </>
          ) : (
            <>
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">You did it!</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                {info.positiveMessage}
              </p>
            </>
          )}
        </motion.div>

        {/* The Force Explained */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: hasMoodTracking ? 1.2 : 0.6 }}
          className={`bg-gradient-to-br ${info.color} rounded-2xl p-8 mb-8 shadow-lg`}
        >
          <h3 className={`text-xl font-bold ${info.textColor} mb-3`}>
            The Force: {info.force}
          </h3>
          <p className="text-gray-700 leading-relaxed">
            {info.description}
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: hasMoodTracking ? 1.4 : 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRestart}
            className={`px-8 py-3 bg-gradient-to-r ${info.gradientColor} text-white font-semibold rounded-full shadow-lg`}
          >
            Try Another Tool
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  )
}
