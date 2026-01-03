import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function ReversalDesireTool({ onComplete }) {
  const [stage, setStage] = useState('intro')
  const [answers, setAnswers] = useState({
    avoiding: '',
    feel: '',
    consequence: ''
  })
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isPushing, setIsPushing] = useState(false)
  const [canContinue, setCanContinue] = useState(false)
  const [breathCount, setBreathCount] = useState(0)

  // Stages: intro → breathe → understand-force → questions → reflect → visualization → breathe-before → active → breakthrough → complete

  const questions = [
    {
      id: 'avoiding',
      question: "Take a moment... What are you avoiding right now?",
      help: "Be honest with yourself. There's no judgment here. What task, conversation, or action are you putting off?",
      placeholder: "Type what comes to mind..."
    },
    {
      id: 'feel',
      question: "What does this pain feel like to you?",
      help: "Describe it. Anxiety? Fear of failure? Embarrassment? What specific feeling are you running from?",
      placeholder: "Type what you feel..."
    },
    {
      id: 'consequence',
      question: "What will happen if you keep avoiding this?",
      help: "Be specific. How will your life look in 6 months if nothing changes? What opportunity are you losing?",
      placeholder: "Type what you fear..."
    }
  ]

  // Delayed continue button for reading stages
  useEffect(() => {
    if (stage === 'intro' || stage === 'understand-force' || stage === 'reflect' || stage === 'visualization') {
      setCanContinue(false)
      const timer = setTimeout(() => {
        setCanContinue(true)
      }, stage === 'intro' ? 4000 : stage === 'understand-force' ? 8000 : stage === 'reflect' ? 6000 : 5000)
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

  // Interactive pushing mechanic - user must HOLD to push through
  useEffect(() => {
    let interval
    if (isPushing && stage === 'active') {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setStage('breakthrough')
            return 100
          }
          // Gets harder as you go (slower progress near the end)
          const resistance = prev > 70 ? 0.5 : prev > 40 ? 0.7 : 1
          return prev + resistance
        })
      }, 100)
    }
    return () => clearInterval(interval)
  }, [isPushing, stage])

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
        className="absolute inset-0 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50"
        animate={{
          background: stage === 'active' ? [
            'linear-gradient(to bottom right, #fef2f2, #fff7ed, #fefce8)',
            'linear-gradient(to bottom right, #fee2e2, #fed7aa, #fef08a)',
          ] : 'linear-gradient(to bottom right, #fef2f2, #fff7ed, #fefce8)',
        }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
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
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-9xl mb-8"
            >
              🔥
            </motion.div>
            <h2 className="text-5xl font-bold mb-8 text-gray-800">
              Reversal of Desire
            </h2>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <p className="text-xl text-gray-700 leading-relaxed">
                Welcome. Let's talk about the things you're avoiding — the conversations you're not having,
                the projects you're putting off, the changes you're resisting.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                You avoid them because they're painful. But here's the secret: <span className="font-bold text-red-600">pain is the doorway to freedom</span>.
                When you move toward pain instead of away from it, you break through.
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
              className={`px-12 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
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
              className="w-56 h-56 mx-auto mb-12 bg-gradient-to-br from-red-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl"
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
              className={`px-10 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-full shadow-lg transition-all ${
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
              Understanding the Force: Forward Motion
            </h3>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <div>
                <h4 className="text-2xl font-bold text-red-600 mb-3">What is Forward Motion?</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Forward Motion is the psychological force that moves you through discomfort instead of around it.
                  It's what makes you pick up the phone for that hard conversation, start the project you're scared of,
                  or face the truth you've been avoiding.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">Why do we avoid pain?</h4>
                <p className="text-gray-700 leading-relaxed">
                  It's biological. Your brain is wired to move away from pain toward comfort.
                  This worked great when pain meant "tiger about to eat you."
                  But modern pain — embarrassment, failure, difficult emotions — won't kill you.
                  Avoiding it keeps you stuck in a comfort zone that slowly becomes a prison.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">What is the "wall of pain"?</h4>
                <p className="text-gray-700 leading-relaxed">
                  Imagine an invisible wall between you and the life you want. On this side: comfort, safety, your current reality.
                  On the other side: growth, freedom, the person you're meant to become.
                  The wall is made of pain — fear, discomfort, uncertainty. Most people spend their lives pacing in front of this wall, never crossing it.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">How does this tool work?</h4>
                <p className="text-gray-700 leading-relaxed">
                  You're going to visualize yourself moving toward the pain instead of away from it.
                  You'll see yourself standing in your comfort zone, see the wall of pain ahead, and then —
                  here's the key — <span className="font-semibold">you'll actively push yourself through it</span>.
                </p>
                <p className="text-gray-700 leading-relaxed mt-3">
                  On the other side? Freedom. The breakthrough. The life you want.
                </p>
              </div>
              <div className="bg-red-50 rounded-2xl p-6 border-l-4 border-red-500">
                <p className="text-gray-700 leading-relaxed italic">
                  "The Reversal of Desire means embracing what you've been running from.
                  Pain isn't the enemy — avoidance is. When you move toward pain, it loses its power over you."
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
                className={`px-12 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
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
                      index <= currentQuestion ? 'bg-red-500' : 'bg-gray-200'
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
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-red-400 focus:outline-none mb-6 min-h-32 text-gray-700 resize-none"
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
                      ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white hover:shadow-lg cursor-pointer'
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
                <h4 className="text-sm uppercase tracking-wide text-red-600 mb-2">What You're Avoiding:</h4>
                <p className="text-lg text-gray-800 italic">"{answers.avoiding}"</p>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-wide text-red-600 mb-2">The Pain You Feel:</h4>
                <p className="text-lg text-gray-800 italic">"{answers.feel}"</p>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-wide text-red-600 mb-2">Consequence of Avoidance:</h4>
                <p className="text-lg text-gray-800 italic">"{answers.consequence}"</p>
              </div>
              <div className="bg-red-50 rounded-2xl p-6 mt-8">
                <p className="text-gray-700 leading-relaxed">
                  This is your wall. This pain is what stands between you and freedom.
                  Now we're going to move through it.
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
                className={`px-12 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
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
                <h4 className="text-xl font-bold text-red-600 mb-3">Step 1: See Your Comfort Zone</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Picture yourself standing in your comfort zone — the familiar, safe place where you currently live.
                  It's comfortable but limiting. You can see the walls around you.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-red-600 mb-3">Step 2: See the Wall of Pain</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Ahead of you is a dark wall made of the pain you've been avoiding: <span className="italic font-semibold">"{answers.feel}"</span>.
                  It looks scary, dense, impenetrable. This is what's been stopping you.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-red-600 mb-3">Step 3: Push Through the Wall</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Here's where you take action. You're going to <span className="font-semibold">actively push yourself through the wall</span>.
                  Hold down and keep pushing — you'll feel resistance, but keep going.
                  Say the mantra: <span className="font-semibold">"Bring it on. I love pain. Pain sets me free."</span>
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-red-600 mb-3">Step 4: Break Through to Freedom</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  On the other side of the wall is the breakthrough — light, space, freedom.
                  You've transformed pain into forward motion. You're free.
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
                className={`px-12 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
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
              Let's center ourselves before we push through.
            </p>

            <motion.div
              animate={{
                scale: breathCount % 2 === 0 ? [1, 1.3, 1] : [1, 0.7, 1],
              }}
              transition={{ duration: 4, ease: "easeInOut" }}
              className="w-56 h-56 mx-auto mb-12 bg-gradient-to-br from-red-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl"
            >
              <span className="text-white text-2xl font-semibold">
                {breathCount % 2 === 0 ? "Breathe In" : "Breathe Out"}
              </span>
            </motion.div>

            <motion.button
              animate={{
                opacity: canContinue ? 1 : 0.4,
              }}
              onClick={() => canContinue && setStage('active')}
              disabled={!canContinue}
              className={`px-10 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-full shadow-lg transition-all ${
                canContinue ? 'cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              {canContinue ? "Begin the Tool" : "Breathing..."}
            </motion.button>
          </motion.div>
        )}

        {/* ACTIVE TOOL - INTERACTIVE PUSHING */}
        {stage === 'active' && (
          <motion.div
            key="active"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 w-full max-w-4xl px-4"
          >
            <motion.div className="text-center mb-12">
              {progress === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <h3 className="text-3xl font-bold mb-4 text-gray-800">
                    Press and HOLD on yourself to push through the wall
                  </h3>
                  <p className="text-xl text-gray-600 mb-2">
                    Say the mantra as you push:
                  </p>
                  <p className="text-2xl font-bold text-red-600 italic">
                    "Bring it on. I love pain. Pain sets me free."
                  </p>
                </motion.div>
              )}
              {progress > 0 && progress < 40 && (
                <motion.div
                  key="moving1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <h3 className="text-2xl font-semibold text-gray-700">
                    Keep pushing... the wall is getting closer...
                  </h3>
                  <p className="text-lg text-gray-600 italic mt-2">"Bring it on..."</p>
                </motion.div>
              )}
              {progress >= 40 && progress < 70 && (
                <motion.div
                  key="moving2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <h3 className="text-2xl font-semibold text-gray-700">
                    You're touching the pain now... don't stop pushing!
                  </h3>
                  <p className="text-lg text-gray-600 italic mt-2">"I love pain..."</p>
                </motion.div>
              )}
              {progress >= 70 && progress < 100 && (
                <motion.div
                  key="moving3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <h3 className="text-2xl font-semibold text-gray-700">
                    Almost through... you're breaking free! Keep holding!
                  </h3>
                  <p className="text-lg text-gray-600 italic mt-2">"Pain sets me free!"</p>
                </motion.div>
              )}
            </motion.div>

            <div className="relative h-96 flex items-center justify-center mb-8">
              {/* Comfort Zone (fades as you move) */}
              <motion.div
                initial={{ opacity: 0.8 }}
                animate={{ opacity: Math.max(0, 0.8 - progress / 100) }}
                className="absolute left-0 top-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-br from-green-200 to-blue-200 rounded-full blur-3xl"
              />

              {/* Wall of Pain */}
              <motion.div
                initial={{ opacity: 1, scale: 1 }}
                animate={{
                  opacity: progress > 40 ? Math.max(0, 1 - (progress - 40) / 60) : 1,
                  scale: progress > 40 ? 1 + (progress - 40) / 60 : 1,
                  x: progress > 40 ? (progress - 40) * 4 : 0
                }}
                transition={{ duration: 0.3 }}
                className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-96"
              >
                <div className="relative w-full h-full">
                  <motion.div
                    animate={{
                      scale: [1, 1.05, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-r from-gray-800 via-gray-900 to-black opacity-90 rounded-3xl"
                  />
                  {/* Cracks appearing as you push through */}
                  {progress > 50 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0"
                    >
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{ delay: i * 0.1 }}
                          className="absolute bg-white/30 w-1"
                          style={{
                            left: `${20 + i * 20}%`,
                            height: '100%',
                            transformOrigin: 'top'
                          }}
                        />
                      ))}
                    </motion.div>
                  )}
                </div>
              </motion.div>

              {/* YOU - draggable/pressable character */}
              <motion.button
                onPointerDown={() => setIsPushing(true)}
                onPointerUp={() => setIsPushing(false)}
                onPointerLeave={() => setIsPushing(false)}
                animate={{
                  x: progress * 4,
                  scale: isPushing ? 1.1 : 1
                }}
                whileTap={{ scale: 1.15 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="absolute left-32 top-1/2 -translate-y-1/2 cursor-pointer select-none touch-none"
              >
                <motion.div
                  animate={{
                    rotate: isPushing ? [0, -2, 2, 0] : 0,
                  }}
                  transition={{ duration: 0.2, repeat: isPushing ? Infinity : 0 }}
                  className="text-8xl"
                >
                  🏃
                </motion.div>
                {isPushing && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: [0.5, 1, 0.5], x: [20, 40, 60] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-4xl"
                  >
                    💨
                  </motion.div>
                )}
              </motion.button>

              {/* Freedom Zone (appears as you breakthrough) */}
              {progress > 70 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: (progress - 70) / 30 }}
                  className="absolute right-64 top-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-full blur-3xl"
                />
              )}
            </div>

            {/* Progress Bar */}
            <div className="max-w-md mx-auto">
              <div className="bg-gray-200 h-3 rounded-full overflow-hidden mb-2">
                <motion.div
                  className="h-full bg-gradient-to-r from-red-500 to-orange-500"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <p className="text-center text-sm text-gray-600">
                {isPushing ? "Keep pushing!" : "Press and hold on yourself to push through"}
              </p>
            </div>
          </motion.div>
        )}

        {/* BREAKTHROUGH */}
        {stage === 'breakthrough' && (
          <motion.div
            key="breakthrough"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-3xl text-center"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 360],
              }}
              transition={{ duration: 1.5 }}
              className="text-9xl mb-8"
            >
              ⚡
            </motion.div>
            <h2 className="text-5xl font-bold mb-6 text-gray-800">
              You Broke Through!
            </h2>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <p className="text-2xl text-gray-700 leading-relaxed">
                You moved through the pain: <span className="italic font-semibold text-red-700">"{answers.feel}"</span>
              </p>
              <p className="text-xl text-gray-700 leading-relaxed">
                You're no longer avoiding: <span className="italic font-semibold">"{answers.avoiding}"</span>
              </p>
              <div className="bg-orange-50 rounded-2xl p-6">
                <p className="text-lg text-gray-700 leading-relaxed">
                  On the other side of pain is freedom. You found it by moving toward what you were running from.
                </p>
              </div>
            </div>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onComplete}
              className="px-12 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white text-lg font-semibold rounded-full shadow-lg"
            >
              Complete
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
