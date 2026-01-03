import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function ActiveLoveTool({ onComplete }) {
  const [stage, setStage] = useState('intro') // intro, breathe, understand-force, questions, reflect, visualization, breathe-before, active, liberation, complete
  const [answers, setAnswers] = useState({
    person: '',
    situation: '',
    feeling: ''
  })
  const [isHolding, setIsHolding] = useState(false)
  const [progress, setProgress] = useState(0)
  const [ripples, setRipples] = useState([])
  const [canContinue, setCanContinue] = useState(false)
  const [breathCount, setBreathCount] = useState(0)
  const [currentQuestion, setCurrentQuestion] = useState(0)

  const questions = [
    {
      id: 'person',
      question: "Who are you angry at or resentful toward?",
      help: "It could be a specific person, a group, or even yourself. There's no judgment—anger is a natural human emotion.",
      placeholder: "Type their name or describe them..."
    },
    {
      id: 'situation',
      question: "What did they do? What feels unfair?",
      help: "Tell the story. What happened that hurt you? What feels unjust about this situation?",
      placeholder: "Describe what happened..."
    },
    {
      id: 'feeling',
      question: "How does holding onto this make you feel?",
      help: "Notice how the resentment lives in your body and mind. Does it make you tense? Distracted? Exhausted?",
      placeholder: "I feel..."
    }
  ]

  // Breathing exercise timer
  useEffect(() => {
    if (stage === 'breathe' || stage === 'breathe-before') {
      setBreathCount(0)
      const timer = setTimeout(() => {
        setCanContinue(true)
      }, 8000)

      const breathInterval = setInterval(() => {
        setBreathCount(prev => prev + 1)
      }, 4000)

      return () => {
        clearTimeout(timer)
        clearInterval(breathInterval)
      }
    }
  }, [stage])

  // Delayed continue button
  useEffect(() => {
    if (stage === 'intro' || stage === 'understand-force' || stage === 'reflect' || stage === 'visualization') {
      setCanContinue(false)
      const timer = setTimeout(() => {
        setCanContinue(true)
      }, stage === 'intro' ? 4000 : stage === 'understand-force' ? 8000 : stage === 'reflect' ? 6000 : 5000)
      return () => clearTimeout(timer)
    }
  }, [stage])

  useEffect(() => {
    let interval
    if (isHolding && stage === 'active') {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setStage('liberation')
            return 100
          }
          return prev + 1.2 // Slower
        })
      }, 100)

      const rippleInterval = setInterval(() => {
        setRipples(prev => [...prev, Date.now()])
      }, 600)

      return () => {
        clearInterval(interval)
        clearInterval(rippleInterval)
      }
    }
    return () => clearInterval(interval)
  }, [isHolding, stage])

  // Clean up old ripples
  useEffect(() => {
    const cleanup = setInterval(() => {
      setRipples(prev => prev.filter(time => Date.now() - time < 2000))
    }, 100)
    return () => clearInterval(cleanup)
  }, [])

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

  const handleHoldStart = () => {
    if (stage === 'active') {
      setIsHolding(true)
    }
  }

  const handleHoldEnd = () => {
    if (progress < 100) {
      setIsHolding(false)
      setProgress(0)
      setRipples([])
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50"
        animate={{
          background: [
            'linear-gradient(to bottom right, #fdf2f8, #fff1f2, #faf5ff)',
            'linear-gradient(to bottom right, #fff1f2, #faf5ff, #fdf2f8)',
            'linear-gradient(to bottom right, #faf5ff, #fdf2f8, #fff1f2)',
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
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-8xl mb-8"
            >
              💗
            </motion.div>
            <h2 className="text-5xl font-bold mb-6 text-gray-800">
              Active Love
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed mb-8">
              <p>
                Welcome. You're carrying something heavy—anger, resentment, or hurt from someone who wronged you.
              </p>
              <p>
                When we're hurt, our natural response is to contract inward, replaying what happened over and over.
                We hold onto the resentment, hoping it will somehow make things right.
                <span className="font-semibold text-pink-600"> But it doesn't</span>.
              </p>
              <p>
                Active Love is about making a radical choice: to send love <span className="italic font-semibold">toward</span> the person who hurt you.
                Not for them—for <span className="font-semibold">you</span>.
              </p>
            </div>
            <motion.button
              animate={{
                opacity: canContinue ? 1 : 0.4,
                scale: canContinue ? 1 : 0.95,
              }}
              whileHover={canContinue ? { scale: 1.05 } : {}}
              onClick={() => canContinue && setStage('breathe')}
              disabled={!canContinue}
              className={`px-10 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-lg font-semibold rounded-full shadow-lg ${canContinue ? 'cursor-pointer' : 'cursor-not-allowed'}`}
            >
              {canContinue ? "I'm ready to learn" : "Reading..."}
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
              Let's begin with a breath
            </h3>
            <p className="text-lg text-gray-600 mb-12">
              Before we explore this pain, take a moment to center yourself.
            </p>

            <motion.div
              animate={{
                scale: breathCount % 2 === 0 ? [1, 1.3, 1] : [1, 0.7, 1],
              }}
              transition={{ duration: 4, ease: "easeInOut" }}
              className="w-48 h-48 mx-auto mb-8 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center shadow-2xl"
            >
              <span className="text-white text-xl font-semibold">
                {breathCount % 2 === 0 ? "Breathe In" : "Breathe Out"}
              </span>
            </motion.div>

            <motion.button
              animate={{ opacity: canContinue ? 1 : 0.4 }}
              whileHover={canContinue ? { scale: 1.05 } : {}}
              onClick={() => canContinue && setStage('understand-force')}
              disabled={!canContinue}
              className={`px-10 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-lg font-semibold rounded-full shadow-lg ${canContinue ? 'cursor-pointer' : 'cursor-not-allowed'}`}
            >
              {canContinue ? "Continue" : "Breathing..."}
            </motion.button>
          </motion.div>
        )}

        {/* UNDERSTAND THE FORCE */}
        {stage === 'understand-force' && (
          <motion.div
            key="understand-force"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-3xl relative z-10"
          >
            <h3 className="text-4xl font-bold mb-8 text-center text-gray-800">
              Understanding the Force: Outflow
            </h3>

            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <div>
                <h4 className="text-2xl font-bold text-pink-600 mb-3">What is Outflow?</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Outflow is the psychological force that expands your consciousness beyond yourself.
                  When you're hurt, you naturally contract—pulling inward, focusing on your pain.
                  Outflow reverses this by pushing energy outward.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">Why does resentment trap us?</h4>
                <p className="text-gray-700 leading-relaxed">
                  Holding onto anger creates a mental loop—you replay what happened, imagine what you should have said,
                  feel the injustice over and over. This maze has no exit... until you choose to send love outward.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">Isn't this letting them off the hook?</h4>
                <p className="text-gray-700 leading-relaxed">
                  No. Active Love isn't about condoning what they did or pretending it didn't hurt.
                  It's about freeing <span className="font-semibold">you</span> from the prison of resentment.
                  They don't even need to know you're doing this. This is for your liberation.
                </p>
              </div>

              <div className="bg-pink-50 rounded-xl p-6 border-l-4 border-pink-500">
                <p className="text-gray-800 leading-relaxed">
                  <span className="font-semibold">The practice:</span> You'll visualize the person and consciously send love
                  toward them—not as a feeling, but as an action. You don't have to feel loving. You just have to choose to send love.
                </p>
              </div>
            </div>

            <div className="text-center">
              <motion.button
                animate={{ opacity: canContinue ? 1 : 0.4 }}
                whileHover={canContinue ? { scale: 1.05 } : {}}
                onClick={() => canContinue && setStage('questions')}
                disabled={!canContinue}
                className={`px-10 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-lg font-semibold rounded-full shadow-lg ${canContinue ? 'cursor-pointer' : 'cursor-not-allowed'}`}
              >
                {canContinue ? "I understand. Let's continue" : "Take your time reading..."}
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
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl">
              <div className="flex gap-2 mb-6">
                {questions.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 flex-1 rounded-full transition-all duration-500 ${
                      index <= currentQuestion ? 'bg-pink-500' : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>

              <h3 className="text-2xl font-bold mb-3 text-gray-800">
                {questions[currentQuestion].question}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {questions[currentQuestion].help}
              </p>

              <textarea
                value={answers[questions[currentQuestion].id]}
                onChange={(e) => handleAnswerChange(e.target.value)}
                placeholder={questions[currentQuestion].placeholder}
                className="w-full p-5 border-2 border-gray-200 rounded-xl focus:border-pink-400 focus:outline-none mb-6 min-h-32 text-gray-700 leading-relaxed"
                autoFocus
              />

              <div className="flex justify-between items-center">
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
                  className={`px-8 py-3 rounded-full transition-all ml-auto ${
                    answers[questions[currentQuestion].id] && answers[questions[currentQuestion].id].length >= 5
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:shadow-lg cursor-pointer'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {currentQuestion < questions.length - 1 ? 'Next →' : 'Continue'}
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* REFLECT ON ANSWERS */}
        {stage === 'reflect' && (
          <motion.div
            key="reflect"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-3xl relative z-10"
          >
            <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Look at what you're carrying
            </h3>

            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl space-y-6 mb-8">
              <div>
                <p className="text-sm uppercase tracking-wide text-pink-600 mb-2">Who hurt you</p>
                <p className="text-lg text-gray-800 italic">"{answers.person}"</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-wide text-rose-600 mb-2">What they did</p>
                <p className="text-lg text-gray-800 italic">"{answers.situation}"</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-wide text-purple-600 mb-2">How it makes you feel</p>
                <p className="text-lg text-gray-800 italic">"{answers.feeling}"</p>
              </div>

              <div className="bg-rose-50 rounded-xl p-6 mt-6">
                <p className="text-gray-700 leading-relaxed">
                  This resentment is like carrying a heavy stone. Every time you think about it, the stone gets heavier.
                  <br /><br />
                  <span className="font-semibold">You're about to set it down.</span>
                </p>
              </div>
            </div>

            <div className="text-center">
              <motion.button
                animate={{ opacity: canContinue ? 1 : 0.4 }}
                whileHover={canContinue ? { scale: 1.05 } : {}}
                onClick={() => canContinue && setStage('visualization')}
                disabled={!canContinue}
                className={`px-10 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-lg font-semibold rounded-full shadow-lg ${canContinue ? 'cursor-pointer' : 'cursor-not-allowed'}`}
              >
                {canContinue ? "I'm ready" : "Reflecting..."}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* VISUALIZATION INSTRUCTION */}
        {stage === 'visualization' && (
          <motion.div
            key="visualization"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="max-w-3xl relative z-10"
          >
            <h2 className="text-4xl font-bold mb-8 text-center text-gray-800">
              Here's what you'll do
            </h2>
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-8 mb-8">
              <div className="flex items-start gap-4">
                <div className="text-4xl">👤</div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Visualize them</h4>
                  <p className="text-gray-700 leading-relaxed">
                    See <span className="italic font-semibold">"{answers.person}"</span> in your mind.
                    See their face, their presence. Right now, they're surrounded by darkness—the pain they caused you.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-4xl">💗</div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Send love from your heart</h4>
                  <p className="text-gray-700 leading-relaxed">
                    You'll hold your finger on the heart. As you do, imagine love—not as a feeling, but as energy,
                    as light—flowing from your heart toward them. Watch it dissolve the darkness around them.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-4xl">🌊</div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Feel the flow outward</h4>
                  <p className="text-gray-700 leading-relaxed">
                    As love flows out, notice what happens inside you. The tight knot of resentment begins to loosen.
                    You're not doing this for them. You're freeing yourself.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-2xl p-6 border-2 border-pink-200">
                <p className="text-gray-800 leading-relaxed">
                  <span className="font-semibold">Remember:</span> This isn't about forgiving or forgetting.
                  It's about choosing your freedom over your resentment.
                </p>
              </div>
            </div>

            <div className="text-center">
              <motion.button
                animate={{ opacity: canContinue ? 1 : 0.4 }}
                whileHover={canContinue ? { scale: 1.05 } : {}}
                onClick={() => canContinue && setStage('breathe-before')}
                disabled={!canContinue}
                className={`px-12 py-5 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xl font-bold rounded-full shadow-2xl ${canContinue ? 'cursor-pointer' : 'cursor-not-allowed'}`}
              >
                {canContinue ? "I see it clearly" : "Visualizing..."}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* BREATHE BEFORE ACTION */}
        {stage === 'breathe-before' && (
          <motion.div
            key="breathe-before"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-2xl text-center relative z-10"
          >
            <h3 className="text-3xl font-bold mb-6 text-gray-800">
              One final breath
            </h3>
            <p className="text-lg text-gray-600 mb-12">
              This takes courage. Breathe into that courage.
            </p>

            <motion.div
              animate={{
                scale: breathCount % 2 === 0 ? [1, 1.4, 1] : [1, 0.7, 1],
              }}
              transition={{ duration: 4, ease: "easeInOut" }}
              className="w-56 h-56 mx-auto mb-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full flex items-center justify-center shadow-2xl"
            >
              <span className="text-white text-2xl font-bold">
                {breathCount % 2 === 0 ? "Breathe In" : "Breathe Out"}
              </span>
            </motion.div>

            <motion.button
              animate={{ opacity: canContinue ? 1 : 0.4 }}
              whileHover={canContinue ? { scale: 1.05 } : {}}
              onClick={() => canContinue && setStage('active')}
              disabled={!canContinue}
              className={`px-12 py-5 bg-gradient-to-r from-pink-600 to-rose-600 text-white text-xl font-bold rounded-full shadow-2xl ${canContinue ? 'cursor-pointer' : 'cursor-not-allowed'}`}
            >
              {canContinue ? "Begin Active Love" : "Breathing..."}
            </motion.button>
          </motion.div>
        )}

        {/* ACTIVE TOOL */}
        {stage === 'active' && (
          <motion.div
            key="active"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 w-full max-w-4xl px-4"
          >
            <motion.div className="text-center mb-12">
              {!isHolding && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <h3 className="text-3xl font-bold mb-4 text-gray-800">
                    Hold your finger on the heart
                  </h3>
                  <p className="text-xl text-gray-600">
                    Visualize {answers.person} and send love outward...
                  </p>
                </motion.div>
              )}
              {isHolding && progress < 50 && (
                <motion.div key="holding1" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h3 className="text-2xl font-semibold text-gray-700">
                    Love is flowing from your heart...
                  </h3>
                  <p className="text-lg text-gray-600 italic mt-2">Keep holding... keep sending...</p>
                </motion.div>
              )}
              {isHolding && progress >= 50 && progress < 90 && (
                <motion.div key="holding2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h3 className="text-2xl font-semibold text-gray-700">
                    The darkness is dissolving...
                  </h3>
                  <p className="text-lg text-gray-600 italic mt-2">You're breaking free from resentment...</p>
                </motion.div>
              )}
              {isHolding && progress >= 90 && (
                <motion.div key="holding3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h3 className="text-2xl font-semibold text-gray-700">
                    Almost there... the flow is complete...
                  </h3>
                  <p className="text-lg text-gray-600 italic mt-2">Liberation is coming...</p>
                </motion.div>
              )}
            </motion.div>

            <div className="relative h-96 flex items-center justify-center">
              {/* Person silhouette at top */}
              <motion.div
                initial={{ opacity: 0.3, scale: 0.5 }}
                animate={{
                  opacity: isHolding ? 1 : 0.3,
                  scale: isHolding ? 1 : 0.5,
                }}
                className="absolute top-0 w-20 h-20 flex items-center justify-center"
              >
                <div className="text-6xl opacity-70">🧍</div>
                {/* Dark clouds dissolving */}
                <AnimatePresence>
                  {!isHolding && (
                    <motion.div
                      initial={{ opacity: 0.6 }}
                      className="absolute inset-0 bg-gray-600 rounded-full blur-xl"
                    />
                  )}
                  {isHolding && progress < 50 && (
                    <motion.div
                      exit={{ opacity: 0, scale: 1.5 }}
                      transition={{ duration: 1 }}
                      className="absolute inset-0 bg-gray-500 rounded-full blur-xl opacity-40"
                    />
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Ripples */}
              {ripples.map((id) => (
                <motion.div
                  key={id}
                  initial={{ scale: 1, opacity: 1 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="absolute w-40 h-40 border-4 border-pink-400 rounded-full"
                />
              ))}

              {/* Glow effect */}
              <motion.div
                animate={{
                  scale: isHolding ? [1, 1.2, 1] : 1,
                  opacity: isHolding ? [0.5, 0.7, 0.5] : 0.3,
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute w-48 h-48 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full blur-3xl"
              />

              {/* The Heart Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                onMouseDown={handleHoldStart}
                onMouseUp={handleHoldEnd}
                onMouseLeave={handleHoldEnd}
                onTouchStart={handleHoldStart}
                onTouchEnd={handleHoldEnd}
                className="relative z-10 w-40 h-40 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-all focus:outline-none"
                style={{
                  boxShadow: isHolding
                    ? '0 0 60px rgba(244, 114, 182, 0.8), 0 0 100px rgba(244, 114, 182, 0.4)'
                    : '0 20px 40px rgba(0, 0, 0, 0.2)'
                }}
              >
                <svg className="w-20 h-20 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </motion.button>

              {/* Progress Ring */}
              <svg className="absolute w-48 h-48 -rotate-90">
                <circle cx="96" cy="96" r="90" stroke="#fecdd3" strokeWidth="4" fill="none" />
                <motion.circle
                  cx="96" cy="96" r="90" stroke="#f43f5e" strokeWidth="4" fill="none"
                  strokeDasharray={565.48}
                  strokeDashoffset={565.48 * (1 - progress / 100)}
                  strokeLinecap="round"
                  transition={{ duration: 0.1 }}
                />
              </svg>
            </div>

            {/* Progress indicator */}
            {isHolding && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-8 text-center"
              >
                <div className="text-4xl font-bold text-rose-600">{Math.round(progress)}%</div>
                <div className="text-sm text-gray-600 mt-2">Love flowing outward</div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* LIBERATION */}
        {stage === 'liberation' && (
          <motion.div
            key="liberation"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl text-center relative z-10"
          >
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, 10, -10, 0],
              }}
              transition={{ duration: 1 }}
              className="text-9xl mb-6"
            >
              ✨
            </motion.div>
            <h2 className="text-5xl font-bold mb-6 text-gray-800">
              You're Free
            </h2>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <p className="text-xl text-gray-700 leading-relaxed">
                Do you feel that lightness? The resentment you were carrying—it's lighter now.
                Maybe not completely gone, but you just proved you can choose differently.
              </p>
              <p className="text-xl text-gray-700 leading-relaxed">
                You activated <span className="font-bold text-pink-600">Outflow</span>—the force
                that expands your consciousness beyond the prison of resentment.
              </p>
              <p className="text-xl text-gray-700 leading-relaxed">
                Every time you find yourself replaying what happened, getting angry all over again—
                you can use this tool. Send love outward. Choose freedom.
              </p>
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-2xl p-6 mt-6">
                <p className="text-lg font-semibold text-gray-800">
                  The next time you think of {answers.person}, try this again.
                  <br />
                  Each time gets easier. Each time sets you more free.
                </p>
              </div>
            </div>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => {
                setStage('complete')
                setTimeout(() => onComplete(), 2000)
              }}
              className="px-12 py-5 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xl font-bold rounded-full shadow-2xl"
            >
              I understand
            </motion.button>
          </motion.div>
        )}

        {/* COMPLETE */}
        {stage === 'complete' && (
          <motion.div
            key="complete"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-2xl text-center relative z-10"
          >
            <div className="text-8xl mb-6">💗</div>
            <h2 className="text-4xl font-bold text-gray-800">
              Outflow Activated
            </h2>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
