import { motion } from 'framer-motion'

export default function Welcome({ onComplete }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl text-center"
      >
        {/* Heart Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mb-8"
        >
          <div className="w-32 h-32 mx-auto relative">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full blur-xl opacity-60"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-20 h-20 text-rose-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent"
        >
          Active Love
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xl text-gray-700 mb-8"
        >
          A tool to dissolve resentment and break free from anger
        </motion.p>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 mb-8 shadow-lg"
        >
          <p className="text-gray-700 mb-4 text-lg leading-relaxed">
            When someone has wronged you, it's natural to feel angry or stuck in thoughts of unfairness.
            But holding onto resentment keeps you trapped in a mental maze.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            <span className="font-semibold text-rose-600">Active Love</span> uses the force of{' '}
            <span className="font-semibold text-purple-600">Outflow</span> to help you send love
            toward the person or situation, freeing yourself from the prison of negative thoughts.
          </p>
        </motion.div>

        {/* Time indicator */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="text-sm text-gray-500 mb-6"
        >
          This tool takes just 3-5 seconds
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onComplete}
          className="px-12 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Begin
        </motion.button>

        {/* Attribution */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-8 text-sm text-gray-500"
        >
          Based on "The Tools" by Phil Stutz & Barry Michels
        </motion.p>
      </motion.div>
    </div>
  )
}
