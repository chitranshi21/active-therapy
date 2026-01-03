import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function GratefulFlowTool({ onComplete }) {
  const [stage, setStage] = useState('intro')
  const [gratitudes, setGratitudes] = useState([])
  const [currentInput, setCurrentInput] = useState('')
  const [flowIntensity, setFlowIntensity] = useState(0)
  const [orbs, setOrbs] = useState([])
  const [currentPrompt, setCurrentPrompt] = useState(0)
  const [canContinue, setCanContinue] = useState(false)
  const [breathCount, setBreathCount] = useState(0)

  // Stages: intro → breathe → understand-force → input → reflect → visualization → breathe-before → flow → complete

  const gratitudePrompts = [
    {
      main: "Someone in your life you're grateful for",
      help: "Be specific. Not just 'my mom' but 'my mom's patience when I called her three times last night.'"
    },
    {
      main: "A small pleasure you often take for granted",
      help: "The warmth of your coffee, the softness of your pillow, the sound of rain. What simple pleasure makes life better?"
    },
    {
      main: "A difficulty you're grateful ISN'T happening",
      help: "Sometimes gratitude comes from recognizing what you're NOT experiencing. What hardship are you free from today?"
    },
    {
      main: "A part of your body that works well",
      help: "Your legs that carry you, your eyes that see, your hands that create. What are you grateful your body can do?"
    },
    {
      main: "A moment from today that brought joy",
      help: "Even a tiny moment counts. A smile from a stranger, a good song, a moment of peace. What was it?"
    },
    {
      main: "A skill or ability you have",
      help: "What can you do that makes your life or others' lives better? Cooking, listening, solving problems?"
    },
    {
      main: "Something beautiful you saw recently",
      help: "Sunset, a child's laugh, a tree in bloom, someone's kindness. What beauty did you witness?"
    }
  ]

  // Delayed continue button for reading stages
  useEffect(() => {
    if (stage === 'intro' || stage === 'understand-force' || stage === 'reflect' || stage === 'visualization') {
      setCanContinue(false)
      const timer = setTimeout(() => {
        setCanContinue(true)
      }, stage === 'intro' ? 5000 : stage === 'understand-force' ? 10000 : stage === 'reflect' ? 6000 : 6000)
      return () => clearTimeout(timer)
    }
  }, [stage])

  // Breathing animation
  useEffect(() => {
    if (stage === 'breathe' || stage === 'breathe-before') {
      setCanContinue(false)
      setBreathCount(0)
      const timer = setTimeout(() => setCanContinue(true), 8000)
      const breathInterval = setInterval(() => {
        setBreathCount(prev => prev + 1)
      }, 4000)
      return () => {
        clearTimeout(timer)
        clearInterval(breathInterval)
      }
    }
  }, [stage])

  // Flow animation
  useEffect(() => {
    if (stage === 'flow') {
      const interval = setInterval(() => {
        setFlowIntensity(prev => Math.min(prev + 3, 100))
      }, 400)

      const orbInterval = setInterval(() => {
        setOrbs(prev => [...prev, { id: Date.now(), x: Math.random() * 100 }])
      }, 700)

      setTimeout(() => {
        setStage('complete')
      }, 12000)

      return () => {
        clearInterval(interval)
        clearInterval(orbInterval)
      }
    }
  }, [stage])

  const handleAddGratitude = () => {
    if (currentInput.trim() && currentInput.trim().length >= 5) {
      setGratitudes([...gratitudes, currentInput.trim()])
      setCurrentInput('')
      if (currentPrompt < gratitudePrompts.length - 1) {
        setCurrentPrompt(currentPrompt + 1)
      }
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleAddGratitude()
    }
  }

  const handleStartReflect = () => {
    if (gratitudes.length >= 3) {
      setStage('reflect')
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50"
        animate={{
          background: stage === 'flow' ? [
            'linear-gradient(to bottom right, #fefce8, #fffbeb, #fff7ed)',
            'linear-gradient(to bottom right, #fffbeb, #fff7ed, #fefce8)',
            'linear-gradient(to bottom right, #fff7ed, #fefce8, #fffbeb)',
          ] : 'linear-gradient(to bottom right, #fefce8, #fffbeb, #fff7ed)',
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />

      <AnimatePresence mode="wait">
        {/* INTRO */}
        {stage === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-3xl text-center relative z-10"
          >
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-9xl mb-8"
            >
              ✨
            </motion.div>
            <h2 className="text-5xl font-bold mb-8 text-gray-800">
              The Grateful Flow
            </h2>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <p className="text-xl text-gray-700 leading-relaxed">
                Welcome. When you're trapped in negative thinking — spiraling, ruminating, stuck in what's wrong —
                gratitude is the way out.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                But this isn't about forcing yourself to "think positive." That doesn't work.
                This is about creating a flow of genuine gratitude that emanates from your heart,
                connecting you to something larger than your problems.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                This tool will show you how.
              </p>
            </div>
            <motion.button
              animate={{
                opacity: canContinue ? 1 : 0.4,
                scale: canContinue ? 1 : 0.95,
              }}
              whileHover={canContinue ? { scale: 1.05 } : {}}
              whileTap={canContinue ? { scale: 0.95 } : {}}
              onClick={() => canContinue && setStage('breathe')}
              disabled={!canContinue}
              className={`px-12 py-4 bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
                canContinue ? 'cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              {canContinue ? "I'm ready" : "Reading..."}
            </motion.button>
          </motion.div>
        )}

        {/* BREATHE */}
        {stage === 'breathe' && (
          <motion.div
            key="breathe"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-2xl text-center relative z-10"
          >
            <h3 className="text-3xl font-bold mb-8 text-gray-800">
              Let's Begin with a Breath
            </h3>
            <p className="text-lg text-gray-600 mb-12">
              Take two slow, deep breaths. Let yourself arrive fully.
            </p>

            <motion.div
              animate={{
                scale: breathCount % 2 === 0 ? [1, 1.3, 1] : [1, 0.7, 1],
              }}
              transition={{ duration: 4, ease: "easeInOut" }}
              className="w-56 h-56 mx-auto mb-12 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center shadow-2xl"
            >
              <span className="text-white text-2xl font-semibold">
                {breathCount % 2 === 0 ? "Breathe In" : "Breathe Out"}
              </span>
            </motion.div>

            <motion.button
              animate={{
                opacity: canContinue ? 1 : 0.4,
              }}
              onClick={() => canContinue && setStage('understand-force')}
              disabled={!canContinue}
              className={`px-10 py-3 bg-gradient-to-r from-yellow-500 to-amber-500 text-white font-semibold rounded-full shadow-lg transition-all ${
                canContinue ? 'cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              {canContinue ? "Continue" : "Breathing..."}
            </motion.button>
          </motion.div>
        )}

        {/* UNDERSTAND THE FORCE */}
        {stage === 'understand-force' && (
          <motion.div
            key="understand-force"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-3xl relative z-10"
          >
            <h3 className="text-4xl font-bold mb-8 text-center text-gray-800">
              Understanding the Force: Connection to Source
            </h3>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <div>
                <h4 className="text-2xl font-bold text-yellow-600 mb-3">What is Connection to Source?</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Connection to Source is a force that expands your awareness beyond your limited self.
                  When you're stuck in negative thinking, you're trapped in a small, dark room — your problems feel enormous because they're all you can see.
                </p>
                <p className="text-gray-700 leading-relaxed mt-3">
                  The Grateful Flow opens a window. It connects you to the abundance of the universe,
                  reminding you that you're part of something larger.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">What is "the Source"?</h4>
                <p className="text-gray-700 leading-relaxed">
                  The Source is the infinite creative energy that flows through everything.
                  Some call it God, some call it the universe, some call it love.
                  The name doesn't matter. What matters is that it exists, it's abundant, and you can connect to it.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">Why does negative thinking trap us?</h4>
                <p className="text-gray-700 leading-relaxed">
                  Negative thoughts are like a black hole — they pull you in and feed on themselves.
                  The more you think about what's wrong, the more evidence you find.
                  This isn't a failure of willpower. It's how the mind works.
                </p>
                <p className="text-gray-700 leading-relaxed mt-3">
                  You can't think your way out. You need to create a different energy — gratitude.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">How does this tool work?</h4>
                <p className="text-gray-700 leading-relaxed">
                  You're going to generate <span className="font-semibold">specific gratitudes</span> (not vague ones like "I'm grateful for my health").
                  Then you'll visualize them as a golden flow emanating from your heart,
                  connecting you to the Source.
                </p>
                <p className="text-gray-700 leading-relaxed mt-3">
                  This isn't just imagination. When you genuinely feel gratitude, you create a real energetic shift.
                  Your problems don't disappear, but they're no longer all you can see.
                </p>
              </div>
              <div className="bg-yellow-50 rounded-2xl p-6 border-l-4 border-yellow-500">
                <p className="text-gray-700 leading-relaxed italic">
                  "The Grateful Flow isn't about denying pain or pretending everything is fine.
                  It's about remembering that alongside the pain, there's also beauty, abundance, and connection."
                </p>
              </div>
            </div>
            <div className="text-center">
              <motion.button
                animate={{
                  opacity: canContinue ? 1 : 0.4,
                  scale: canContinue ? 1 : 0.95,
                }}
                whileHover={canContinue ? { scale: 1.05 } : {}}
                whileTap={canContinue ? { scale: 0.95 } : {}}
                onClick={() => canContinue && setStage('input')}
                disabled={!canContinue}
                className={`px-12 py-4 bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
                  canContinue ? 'cursor-pointer' : 'cursor-not-allowed'
                }`}
              >
                {canContinue ? "I understand" : "Reading..."}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* INPUT GRATITUDES */}
        {stage === 'input' && (
          <motion.div
            key="input"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-2xl w-full relative z-10"
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold mb-2 text-gray-800">
                What are you grateful for?
              </h3>
              <p className="text-base text-gray-700 mb-2 font-semibold">
                {gratitudePrompts[currentPrompt].main}
              </p>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                {gratitudePrompts[currentPrompt].help}
              </p>

              {/* Gratitude Input */}
              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Be specific..."
                  className="flex-1 p-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:outline-none text-gray-700"
                  autoFocus
                />
                <button
                  onClick={handleAddGratitude}
                  disabled={!currentInput.trim() || currentInput.trim().length < 5}
                  className={`px-6 py-4 rounded-xl transition-all ${
                    currentInput.trim() && currentInput.trim().length >= 5
                      ? 'bg-gradient-to-r from-yellow-500 to-amber-500 text-white hover:shadow-lg cursor-pointer'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  ✓
                </button>
              </div>

              {/* List of Gratitudes */}
              <div className="space-y-2 mb-6 max-h-64 overflow-y-auto">
                <AnimatePresence>
                  {gratitudes.map((gratitude, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="bg-gradient-to-r from-yellow-100 to-amber-100 p-4 rounded-lg flex items-center gap-3"
                    >
                      <span className="text-2xl">💛</span>
                      <span className="text-gray-700">{gratitude}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Progress Indicator */}
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>{gratitudes.length} gratitudes</span>
                  <span>{gratitudes.length >= 3 ? 'Ready to continue!' : `Add ${3 - gratitudes.length} more to continue`}</span>
                </div>
                <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-yellow-500 to-amber-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((gratitudes.length / 3) * 100, 100)}%` }}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setCurrentPrompt((currentPrompt + 1) % gratitudePrompts.length)}
                  className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-all text-sm"
                >
                  🔄 Different Prompt
                </button>
                <button
                  onClick={handleStartReflect}
                  disabled={gratitudes.length < 3}
                  className={`flex-1 py-3 rounded-xl transition-all font-semibold ${
                    gratitudes.length >= 3
                      ? 'bg-gradient-to-r from-yellow-500 to-amber-500 text-white hover:shadow-lg cursor-pointer'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {gratitudes.length >= 3 ? 'Continue →' : `Add ${3 - gratitudes.length} more`}
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* REFLECT */}
        {stage === 'reflect' && (
          <motion.div
            key="reflect"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-3xl relative z-10"
          >
            <h3 className="text-4xl font-bold mb-8 text-center text-gray-800">
              Let's Reflect on Your Gratitudes
            </h3>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-4 mb-8">
              <p className="text-lg text-gray-700 mb-6">
                Take a moment to read what you wrote. Let each one sink in.
              </p>
              {gratitudes.map((gratitude, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-gradient-to-r from-yellow-100 to-amber-100 p-6 rounded-2xl"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">💛</span>
                    <p className="text-lg text-gray-800 italic flex-1">"{gratitude}"</p>
                  </div>
                </motion.div>
              ))}
              <div className="bg-yellow-50 rounded-2xl p-6 mt-8">
                <p className="text-gray-700 leading-relaxed">
                  These aren't just words. Each one is a doorway to abundance.
                  Now we're going to use them to create the Grateful Flow.
                </p>
              </div>
            </div>
            <div className="text-center">
              <motion.button
                animate={{
                  opacity: canContinue ? 1 : 0.4,
                  scale: canContinue ? 1 : 0.95,
                }}
                whileHover={canContinue ? { scale: 1.05 } : {}}
                whileTap={canContinue ? { scale: 0.95 } : {}}
                onClick={() => canContinue && setStage('visualization')}
                disabled={!canContinue}
                className={`px-12 py-4 bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
                  canContinue ? 'cursor-pointer' : 'cursor-not-allowed'
                }`}
              >
                {canContinue ? "I'm ready to visualize" : "Reflecting..."}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* VISUALIZATION INSTRUCTIONS */}
        {stage === 'visualization' && (
          <motion.div
            key="visualization"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-3xl relative z-10"
          >
            <h3 className="text-4xl font-bold mb-8 text-center text-gray-800">
              How to Visualize This Tool
            </h3>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <div>
                <h4 className="text-xl font-bold text-yellow-600 mb-3">Step 1: Feel Your Heart</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Place your attention on your heart. Imagine it as a vessel that can hold gratitude.
                  Don't force anything. Just notice your heart.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-yellow-600 mb-3">Step 2: Fill the Vessel</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Think of each gratitude you wrote. See them as golden orbs rising up and filling your heart.
                  Each one makes your heart glow brighter.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-yellow-600 mb-3">Step 3: Let It Overflow</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  When your heart is full, the gratitude begins to overflow.
                  See golden light radiating out from your chest in all directions.
                  This is the <span className="font-semibold">Grateful Flow</span>.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-yellow-600 mb-3">Step 4: Connect to Source</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  This flow doesn't stop at you. It extends outward, connecting you to the infinite abundance of the universe.
                  You're no longer alone in your problems. You're part of something vast.
                </p>
              </div>
            </div>
            <div className="text-center">
              <motion.button
                animate={{
                  opacity: canContinue ? 1 : 0.4,
                  scale: canContinue ? 1 : 0.95,
                }}
                whileHover={canContinue ? { scale: 1.05 } : {}}
                whileTap={canContinue ? { scale: 0.95 } : {}}
                onClick={() => canContinue && setStage('breathe-before')}
                disabled={!canContinue}
                className={`px-12 py-4 bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
                  canContinue ? 'cursor-pointer' : 'cursor-not-allowed'
                }`}
              >
                {canContinue ? "I understand how to visualize" : "Visualizing..."}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* BREATHE BEFORE */}
        {stage === 'breathe-before' && (
          <motion.div
            key="breathe-before"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-2xl text-center relative z-10"
          >
            <h3 className="text-3xl font-bold mb-8 text-gray-800">
              One More Breath
            </h3>
            <p className="text-lg text-gray-600 mb-12">
              Let's center ourselves before we create the flow.
            </p>

            <motion.div
              animate={{
                scale: breathCount % 2 === 0 ? [1, 1.3, 1] : [1, 0.7, 1],
              }}
              transition={{ duration: 4, ease: "easeInOut" }}
              className="w-56 h-56 mx-auto mb-12 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center shadow-2xl"
            >
              <span className="text-white text-2xl font-semibold">
                {breathCount % 2 === 0 ? "Breathe In" : "Breathe Out"}
              </span>
            </motion.div>

            <motion.button
              animate={{
                opacity: canContinue ? 1 : 0.4,
              }}
              onClick={() => canContinue && setStage('flow')}
              disabled={!canContinue}
              className={`px-10 py-3 bg-gradient-to-r from-yellow-500 to-amber-500 text-white font-semibold rounded-full shadow-lg transition-all ${
                canContinue ? 'cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              {canContinue ? "Begin the Flow" : "Breathing..."}
            </motion.button>
          </motion.div>
        )}

        {/* THE FLOW */}
        {stage === 'flow' && (
          <motion.div
            key="flow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 max-w-4xl"
          >
            <div className="text-center mb-12">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-2xl text-gray-700 mb-4"
              >
                Now, stop thinking. Just <span className="font-bold text-yellow-600">feel</span> the gratitude...
              </motion.p>
              <p className="text-lg text-gray-600">
                Let the Grateful Flow emanate from your heart
              </p>
            </div>

            {/* The Visualization */}
            <div className="relative h-96 flex items-center justify-center">
              {/* Floating Gratitude Orbs */}
              {orbs.map((orb) => (
                <motion.div
                  key={orb.id}
                  initial={{ y: 400, x: `${orb.x}%`, opacity: 0, scale: 0 }}
                  animate={{ y: -100, opacity: [0, 1, 1, 0], scale: [0, 1, 1, 0.5] }}
                  transition={{ duration: 4, ease: "easeOut" }}
                  className="absolute w-10 h-10 bg-gradient-to-br from-yellow-300 to-amber-400 rounded-full blur-sm"
                  onAnimationComplete={() => {
                    setOrbs(prev => prev.filter(o => o.id !== orb.id))
                  }}
                />
              ))}

              {/* Central Heart/Source */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="relative z-10"
              >
                {/* Glow */}
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 w-64 h-64 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full blur-3xl"
                />

                {/* Heart */}
                <div className="relative w-64 h-64 flex items-center justify-center">
                  <motion.div
                    animate={{
                      boxShadow: [
                        '0 0 40px rgba(251, 191, 36, 0.6)',
                        '0 0 80px rgba(251, 191, 36, 0.8)',
                        '0 0 40px rgba(251, 191, 36, 0.6)',
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-48 h-48 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center shadow-2xl"
                  >
                    <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </motion.div>
                </div>
              </motion.div>

              {/* Radiating Lines */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 bg-gradient-to-t from-yellow-400 to-transparent"
                  style={{
                    height: '200px',
                    left: '50%',
                    top: '50%',
                    transformOrigin: 'top center',
                    transform: `rotate(${i * 30}deg) translateY(-100px)`
                  }}
                  animate={{
                    opacity: [0, 0.6, 0],
                    scaleY: [0, 1, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                />
              ))}

              {/* Flow Intensity */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute bottom-0 left-0 right-0"
              >
                <p className="text-center text-4xl font-bold text-yellow-600 mb-2">
                  {Math.round(flowIntensity)}%
                </p>
                <p className="text-center text-sm text-gray-600">
                  Connection to Source
                </p>
              </motion.div>
            </div>

            {/* Gratitude Reminders (Subtle) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              className="mt-8 text-center"
            >
              <p className="text-sm text-gray-600 italic">
                {gratitudes[Math.floor(Math.random() * gratitudes.length)]}
              </p>
            </motion.div>
          </motion.div>
        )}

        {/* COMPLETE */}
        {stage === 'complete' && (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl text-center relative z-10"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 360],
              }}
              transition={{ duration: 1.5 }}
              className="text-9xl mb-8"
            >
              🌟
            </motion.div>
            <h2 className="text-5xl font-bold mb-6 text-gray-800">
              You're Connected
            </h2>
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 mb-8">
              <p className="text-xl text-gray-700 mb-4 leading-relaxed">
                You've activated the Grateful Flow and connected to the Source.
              </p>
              <p className="text-lg text-gray-600 mb-4">
                Notice how different you feel from when you started.
              </p>
              <p className="text-base text-gray-600">
                You've activated <span className="font-bold text-yellow-600">Connection to Source</span>
              </p>
            </div>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onComplete}
              className="mt-4 px-10 py-4 bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-lg font-semibold rounded-full shadow-lg"
            >
              Complete
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
