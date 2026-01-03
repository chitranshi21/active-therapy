import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function InnerAuthorityTool({ onComplete }) {
  const [stage, setStage] = useState('intro')
  const [answers, setAnswers] = useState({
    situation: '',
    audience: '',
    flaws: ''
  })
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [canContinue, setCanContinue] = useState(false)
  const [breathCount, setBreathCount] = useState(0)

  // Stages: intro → breathe → understand-force → questions → reflect → visualization → breathe-before → step1 → step2 → step3 → complete

  const questions = [
    {
      id: 'situation',
      question: "Take a moment... When do you feel most insecure or need approval?",
      help: "Be honest with yourself. There's no judgment here. Maybe it's presenting at work, meeting new people, or posting on social media. What situation makes you feel small?",
      placeholder: "Type what comes to mind..."
    },
    {
      id: 'audience',
      question: "Who makes you feel small or judged?",
      help: "Think of specific people or groups. Your boss? Attractive strangers? Successful friends? Who has this power over you?",
      placeholder: "Type who comes to mind..."
    },
    {
      id: 'flaws',
      question: "What are your perceived flaws or weaknesses?",
      help: "What do you think they see when they look at you? What makes you feel 'not good enough'? Be specific and honest.",
      placeholder: "Type what you believe..."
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

  const handleAnswerChange = (value) => {
    setAnswers({
      ...answers,
      [questions[currentQuestion].id]: value
    })
  }

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setStage('reflect')
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50"
        animate={{
          background: [
            'linear-gradient(to bottom right, #faf5ff, #eef2ff, #eff6ff)',
            'linear-gradient(to bottom right, #eef2ff, #eff6ff, #faf5ff)',
            'linear-gradient(to bottom right, #eff6ff, #faf5ff, #eef2ff)',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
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
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-9xl mb-8"
            >
              👑
            </motion.div>
            <h2 className="text-5xl font-bold mb-8 text-gray-800">
              Inner Authority
            </h2>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <p className="text-xl text-gray-700 leading-relaxed">
                Welcome. Let's talk about confidence — real confidence, not the fake kind that depends on other people's approval.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Most of us spend our lives trying to hide our flaws, seeking validation, needing others to think we're smart, attractive, or successful.
                But this kind of approval is fragile. It can be taken away at any moment.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                There's another way. A confidence that comes from <span className="font-bold text-purple-600">within</span> —
                an authority that <span className="italic">no one</span> can take from you.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                This tool will show you how to claim it.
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
              className={`px-12 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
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
              Take two slow, deep breaths. This helps you arrive fully.
            </p>

            <motion.div
              animate={{
                scale: breathCount % 2 === 0 ? [1, 1.3, 1] : [1, 0.7, 1],
              }}
              transition={{ duration: 4, ease: "easeInOut" }}
              className="w-56 h-56 mx-auto mb-12 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center shadow-2xl"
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
              className={`px-10 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold rounded-full shadow-lg transition-all ${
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
              Understanding the Force: Self-Acceptance
            </h3>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <div>
                <h4 className="text-2xl font-bold text-purple-600 mb-3">What is Self-Acceptance?</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Self-Acceptance is the force that creates unshakeable confidence. It doesn't come from being perfect.
                  It comes from accepting <span className="font-semibold">all parts of yourself</span> —
                  including the parts you think are weak, awkward, or flawed.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">What is the Shadow?</h4>
                <p className="text-gray-700 leading-relaxed">
                  Your Shadow is the version of yourself you're ashamed of. It's everything you try to hide:
                  your insecurities, your perceived flaws, the parts of you that feel "not good enough."
                </p>
                <p className="text-gray-700 leading-relaxed mt-3">
                  Most people spend their lives running from their Shadow, trying to project a perfect image.
                  But this creates a split — you're constantly pretending, constantly afraid of being "found out."
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">Why does seeking approval trap us?</h4>
                <p className="text-gray-700 leading-relaxed">
                  When your confidence depends on others thinking you're smart, attractive, or successful,
                  you give them power over you. You become a performer, constantly adjusting yourself to win their approval.
                  This is exhausting and fragile.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">How does this tool work?</h4>
                <p className="text-gray-700 leading-relaxed">
                  Instead of hiding your Shadow, you're going to <span className="font-semibold">bond with it</span>.
                  When you accept all parts of yourself — when you stop pretending —
                  you gain an authority that comes from within. No one can take it from you because it doesn't depend on their opinion.
                </p>
              </div>
              <div className="bg-purple-50 rounded-2xl p-6 border-l-4 border-purple-500">
                <p className="text-gray-700 leading-relaxed italic">
                  "This isn't about arrogance or not caring what others think. It's about standing in your truth —
                  flaws and all — and speaking from that wholeness."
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
                onClick={() => canContinue && setStage('questions')}
                disabled={!canContinue}
                className={`px-12 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
                  canContinue ? 'cursor-pointer' : 'cursor-not-allowed'
                }`}
              >
                {canContinue ? "I understand" : "Reading..."}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* QUESTIONS */}
        {stage === 'questions' && (
          <motion.div
            key="questions"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-2xl w-full relative z-10"
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
              <div className="flex gap-2 mb-8">
                {questions.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 flex-1 rounded-full transition-all ${
                      index <= currentQuestion ? 'bg-purple-500' : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>

              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                {questions[currentQuestion].question}
              </h3>

              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                {questions[currentQuestion].help}
              </p>

              <textarea
                value={answers[questions[currentQuestion].id]}
                onChange={(e) => handleAnswerChange(e.target.value)}
                placeholder={questions[currentQuestion].placeholder}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none mb-6 min-h-32 text-gray-700 resize-none"
                autoFocus
              />

              <div className="flex justify-between">
                {currentQuestion > 0 && (
                  <button
                    onClick={() => setCurrentQuestion(currentQuestion - 1)}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-all"
                  >
                    ← Back
                  </button>
                )}
                <button
                  onClick={handleNextQuestion}
                  disabled={!answers[questions[currentQuestion].id] || answers[questions[currentQuestion].id].length < 5}
                  className={`px-6 py-3 rounded-full transition-all ml-auto ${
                    answers[questions[currentQuestion].id] && answers[questions[currentQuestion].id].length >= 5
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white hover:shadow-lg cursor-pointer'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {currentQuestion < questions.length - 1 ? 'Next →' : 'Continue'}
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
              Let's Reflect on What You Shared
            </h3>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <div>
                <h4 className="text-sm uppercase tracking-wide text-purple-600 mb-2">When You Feel Insecure:</h4>
                <p className="text-lg text-gray-800 italic">"{answers.situation}"</p>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-wide text-purple-600 mb-2">Who Has Power Over You:</h4>
                <p className="text-lg text-gray-800 italic">"{answers.audience}"</p>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-wide text-purple-600 mb-2">Your Perceived Flaws:</h4>
                <p className="text-lg text-gray-800 italic">"{answers.flaws}"</p>
              </div>
              <div className="bg-purple-50 rounded-2xl p-6 mt-8">
                <p className="text-gray-700 leading-relaxed">
                  Thank you for your honesty. What you've shared is your <span className="font-semibold">Shadow</span> —
                  the part of yourself you think is weak or unworthy.
                  Now we're going to do something radical: we're going to bond with it.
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
                className={`px-12 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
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
                <h4 className="text-xl font-bold text-purple-600 mb-3">Step 1: See Your Audience</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Picture yourself standing in front of the people who judge you: <span className="italic font-semibold">"{answers.audience}"</span>.
                  Feel their eyes on you. Notice how small you feel.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-purple-600 mb-3">Step 2: See Your Shadow</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Now see yourself through their eyes — weak, flawed, inadequate. This is your Shadow self.
                  It embodies everything you're afraid they see: <span className="italic font-semibold">"{answers.flaws}"</span>.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-purple-600 mb-3">Step 3: Bond with Your Shadow</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Instead of rejecting this version of yourself, you're going to embrace it.
                  See your true self and your Shadow standing together.
                  Say silently: <span className="font-semibold">"You're with me at all times. We are one."</span>
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-purple-600 mb-3">Step 4: Command Your Audience</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Now, unified with your Shadow, command your audience with a single word: <span className="font-bold">"LISTEN!"</span>
                  Feel the authority in your voice. It comes from within — from wholeness, not perfection.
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
                className={`px-12 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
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
              Let's center ourselves before we begin the visualization.
            </p>

            <motion.div
              animate={{
                scale: breathCount % 2 === 0 ? [1, 1.3, 1] : [1, 0.7, 1],
              }}
              transition={{ duration: 4, ease: "easeInOut" }}
              className="w-56 h-56 mx-auto mb-12 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center shadow-2xl"
            >
              <span className="text-white text-2xl font-semibold">
                {breathCount % 2 === 0 ? "Breathe In" : "Breathe Out"}
              </span>
            </motion.div>

            <motion.button
              animate={{
                opacity: canContinue ? 1 : 0.4,
              }}
              onClick={() => canContinue && setStage('step1')}
              disabled={!canContinue}
              className={`px-10 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold rounded-full shadow-lg transition-all ${
                canContinue ? 'cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              {canContinue ? "Begin the Tool" : "Breathing..."}
            </motion.button>
          </motion.div>
        )}

        {/* STEP 1: SEE THE SHADOW */}
        {stage === 'step1' && (
          <motion.div
            key="step1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-3xl relative z-10"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">
                Step 1: See Your Shadow
              </h2>
              <p className="text-lg text-gray-600">
                Imagine you're in front of your audience: <span className="italic font-semibold text-purple-700">"{answers.audience}"</span>
              </p>
            </div>

            <div className="flex items-center justify-center gap-12 mb-12">
              {/* The Audience */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex flex-col items-center"
              >
                <div className="flex gap-2 mb-4">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      animate={{
                        y: [0, -5, 0]
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                      className="text-5xl"
                    >
                      👥
                    </motion.div>
                  ))}
                </div>
                <p className="text-sm text-gray-600 font-semibold">Critical Audience</p>
              </motion.div>

              {/* Arrow */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.0, duration: 0.5 }}
                className="text-4xl"
              >
                →
              </motion.div>

              {/* Your Shadow */}
              <motion.div
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="flex flex-col items-center"
              >
                <div className="relative">
                  <motion.div
                    animate={{
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-8xl grayscale opacity-60"
                  >
                    😔
                  </motion.div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-32 h-16 bg-black/30 blur-xl rounded-full" />
                </div>
                <p className="text-sm text-gray-600 mt-4 font-semibold">Your Shadow Self</p>
                <p className="text-xs text-gray-500 text-center mt-2 max-w-xs italic">
                  "{answers.flaws}"
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.0 }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 mb-8 max-w-xl mx-auto"
            >
              <p className="text-gray-700 leading-relaxed text-center">
                This is how you see yourself through their eyes — weak, flawed, unworthy.
                This version of you is your <span className="font-bold text-purple-700">Shadow</span>.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5 }}
              className="text-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStage('step2')}
                className="px-10 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-lg font-semibold rounded-full shadow-lg"
              >
                Next: Bond with Shadow
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {/* STEP 2: BOND WITH SHADOW */}
        {stage === 'step2' && (
          <motion.div
            key="step2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-3xl relative z-10"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">
                Step 2: Create an Unbreakable Bond
              </h2>
              <p className="text-lg text-gray-600">
                Click the handshake to bond with your Shadow
              </p>
            </div>

            <div className="flex items-center justify-center gap-8 mb-12">
              {/* True Self */}
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center"
              >
                <div className="text-8xl">😊</div>
                <p className="text-sm text-gray-600 mt-2 font-semibold">True Self</p>
              </motion.div>

              {/* Bond Button/Animation */}
              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setStage('step3')}
                className="relative group"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-7xl cursor-pointer"
                >
                  🤝
                </motion.div>
                <div className="absolute -inset-6 bg-purple-400 blur-2xl opacity-0 group-hover:opacity-60 transition-all rounded-full" />
              </motion.button>

              {/* Shadow */}
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center"
              >
                <div className="text-8xl grayscale opacity-60">😔</div>
                <p className="text-sm text-gray-600 mt-2 font-semibold">Shadow Self</p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 max-w-xl mx-auto"
            >
              <p className="text-gray-700 leading-relaxed text-center mb-4">
                Say to yourself silently:
              </p>
              <p className="text-2xl font-bold text-purple-700 text-center italic">
                "You're with me at all times. We are one."
              </p>
            </motion.div>
          </motion.div>
        )}

        {/* STEP 3: COMMAND TOGETHER */}
        {stage === 'step3' && (
          <motion.div
            key="step3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-3xl relative z-10"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">
                Step 3: Command Your Audience
              </h2>
              <p className="text-lg text-gray-600">
                Click the unified self to command "LISTEN!"
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-8 mb-12">
              {/* Audience (smaller now) */}
              <motion.div
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 0.7, opacity: 0.5 }}
                transition={{ duration: 1 }}
                className="flex gap-2"
              >
                {[1, 2, 3].map((i) => (
                  <div key={i} className="text-4xl">👥</div>
                ))}
              </motion.div>

              {/* Unified Self (Powerful) */}
              <motion.button
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStage('complete')}
                className="relative group cursor-pointer"
              >
                <motion.div
                  className="relative z-10"
                >
                  <motion.div
                    animate={{
                      boxShadow: [
                        '0 0 30px rgba(168, 85, 247, 0.4)',
                        '0 0 50px rgba(168, 85, 247, 0.6)',
                        '0 0 30px rgba(168, 85, 247, 0.4)',
                      ]
                    }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="w-56 h-56 bg-gradient-to-br from-purple-400 to-indigo-600 rounded-full flex items-center justify-center shadow-2xl"
                  >
                    <div className="text-8xl">👤</div>
                  </motion.div>
                </motion.div>
                <motion.div
                  className="absolute inset-0 bg-purple-400 blur-3xl opacity-50 rounded-full"
                  animate={{
                    scale: [1, 1.3, 1]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                />
              </motion.button>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-10 py-5 rounded-full shadow-lg"
              >
                <p className="text-3xl font-bold">
                  LISTEN!
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 max-w-xl mx-auto"
            >
              <p className="text-gray-700 leading-relaxed text-center text-lg">
                You and your Shadow speak with one voice. This authority comes from <span className="font-bold">within</span> —
                from wholeness, not perfection. No one can take it from you.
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
              👑
            </motion.div>
            <h2 className="text-5xl font-bold mb-6 text-gray-800">
              You Have Inner Authority
            </h2>
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 mb-8">
              <p className="text-xl text-gray-700 mb-4 leading-relaxed">
                You've integrated your Shadow and claimed your power.
              </p>
              <p className="text-lg text-gray-600">
                You've activated <span className="font-bold text-purple-600">Self-Acceptance</span>
              </p>
            </div>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onComplete}
              className="mt-4 px-10 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-lg font-semibold rounded-full shadow-lg"
            >
              Complete
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
