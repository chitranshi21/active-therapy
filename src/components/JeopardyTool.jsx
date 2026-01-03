import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function JeopardyTool({ onComplete }) {
  const [stage, setStage] = useState('intro')
  const [answers, setAnswers] = useState({
    age: 30,
    procrastinating: '',
    excuse: ''
  })
  const [timelinePosition, setTimelinePosition] = useState(0)
  const [canContinue, setCanContinue] = useState(false)
  const [breathCount, setBreathCount] = useState(0)

  // Stages: intro → breathe → understand-force → questions → reflect → visualization → breathe-before → timeline → deathbed → pause → return → complete

  const lifeExpectancy = 80
  const yearsLeft = Math.max(lifeExpectancy - answers.age, 0)
  const daysLeft = yearsLeft * 365

  // Delayed continue button for reading stages
  useEffect(() => {
    if (stage === 'intro' || stage === 'understand-force' || stage === 'reflect' || stage === 'visualization' || stage === 'pause') {
      setCanContinue(false)
      const timer = setTimeout(() => {
        setCanContinue(true)
      }, stage === 'intro' ? 5000 : stage === 'understand-force' ? 10000 : stage === 'reflect' ? 6000 : stage === 'visualization' ? 6000 : 8000)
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

  // Timeline animation
  const handleStartTimeline = () => {
    setStage('timeline')
    setTimelinePosition(0)
    // Slower animation
    let position = 0
    const interval = setInterval(() => {
      position += 1
      setTimelinePosition(position)
      if (position >= 100) {
        clearInterval(interval)
        setTimeout(() => setStage('deathbed'), 1000)
      }
    }, 50) // Slower than before (was 30ms)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50"
        animate={{
          background: stage === 'deathbed' || stage === 'pause' ? [
            'linear-gradient(to bottom right, #1e293b, #334155, #475569)',
          ] : stage === 'return' ? [
            'linear-gradient(to bottom right, #eff6ff, #ecfeff, #f0fdfa)',
            'linear-gradient(to bottom right, #fef3c7, #fef08a, #fde047)',
          ] : 'linear-gradient(to bottom right, #eff6ff, #ecfeff, #f0fdfa)',
        }}
        transition={{ duration: 2 }}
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
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="text-9xl mb-8"
            >
              ⏳
            </motion.div>
            <h2 className="text-5xl font-bold mb-8 text-gray-800">
              Jeopardy
            </h2>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <p className="text-xl text-gray-700 leading-relaxed">
                Welcome. Let's talk about procrastination — that thing we all do,
                telling ourselves we'll start tomorrow, next week, next year.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We procrastinate because we feel like we have all the time in the world.
                But the truth is: every moment you delay is a moment lost <span className="font-bold text-blue-600">forever</span>.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                This tool uses mortality awareness to create urgency. It's uncomfortable.
                But it works.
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
              className={`px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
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
              Take two slow, deep breaths. This is a powerful tool. Let yourself arrive fully.
            </p>

            <motion.div
              animate={{
                scale: breathCount % 2 === 0 ? [1, 1.3, 1] : [1, 0.7, 1],
              }}
              transition={{ duration: 4, ease: "easeInOut" }}
              className="w-56 h-56 mx-auto mb-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center shadow-2xl"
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
              className={`px-10 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-full shadow-lg transition-all ${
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
              Understanding the Force: Urgency
            </h3>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <div>
                <h4 className="text-2xl font-bold text-blue-600 mb-3">What is Urgency?</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Urgency is the psychological force that makes you act NOW instead of later.
                  It's the opposite of procrastination. When you feel urgency, you stop making excuses.
                  You stop waiting for the "right time." You just move.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">Why do we procrastinate?</h4>
                <p className="text-gray-700 leading-relaxed">
                  Procrastination happens because our brains can't really grasp the future.
                  "Tomorrow" feels abstract and far away. We tell ourselves we have plenty of time,
                  so we choose comfort now and promise ourselves we'll do the hard thing later.
                </p>
                <p className="text-gray-700 leading-relaxed mt-3">
                  But "later" keeps getting pushed back. Days turn into weeks, weeks into years.
                  One day you wake up and realize you never did the thing you always said you would.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">What is mortality awareness?</h4>
                <p className="text-gray-700 leading-relaxed">
                  Mortality awareness is the practice of confronting the fact that you will die.
                  Not someday in the abstract future — but that your life has a specific, limited number of days left.
                </p>
                <p className="text-gray-700 leading-relaxed mt-3">
                  This isn't morbid. It's clarifying. When you truly feel that your time is finite,
                  the excuses fall away. Suddenly "I'll do it tomorrow" sounds like what it is: a lie you tell yourself.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">How does this tool work?</h4>
                <p className="text-gray-700 leading-relaxed">
                  You're going to visualize your life rushing forward to your deathbed.
                  You'll see yourself at the end of your life, looking back, realizing you never did the thing you're procrastinating on.
                </p>
                <p className="text-gray-700 leading-relaxed mt-3">
                  Then you'll return to the present moment — this moment, right now —
                  with the urgency of someone who knows their time is running out. Because it is.
                </p>
              </div>
              <div className="bg-blue-50 rounded-2xl p-6 border-l-4 border-blue-500">
                <p className="text-gray-700 leading-relaxed italic">
                  "This isn't about fear. It's about clarity. Facing your mortality reminds you that your life is happening NOW,
                  not in some imaginary future when conditions are perfect."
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
                className={`px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-2xl w-full relative z-10"
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6 text-gray-800">
                Let's get specific
              </h3>

              {/* Age Input */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  How old are you?
                </label>
                <input
                  type="number"
                  value={answers.age}
                  onChange={(e) => setAnswers({ ...answers, age: parseInt(e.target.value) || 0 })}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-400 focus:outline-none text-gray-700"
                  min="1"
                  max="120"
                />
                <p className="text-sm text-gray-500 mt-2">
                  If you live to 80, you have approximately <span className="font-bold text-blue-600">{daysLeft.toLocaleString()}</span> days remaining.
                </p>
              </div>

              {/* Procrastination */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  What are you procrastinating on?
                </label>
                <p className="text-sm text-gray-500 mb-3">
                  Be honest. What's the one thing you keep putting off? The dream you're delaying?
                  The change you're avoiding? The conversation you're not having?
                </p>
                <textarea
                  value={answers.procrastinating}
                  onChange={(e) => setAnswers({ ...answers, procrastinating: e.target.value })}
                  placeholder="Type what comes to mind..."
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-400 focus:outline-none min-h-24 text-gray-700 resize-none"
                  autoFocus
                />
              </div>

              {/* Excuse */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  What excuse do you tell yourself?
                </label>
                <p className="text-sm text-gray-500 mb-3">
                  The story you tell yourself about why you can't start yet. "I'll do it when..."
                  "I'm too busy..." "I'm not ready..." What's your excuse?
                </p>
                <input
                  type="text"
                  value={answers.excuse}
                  onChange={(e) => setAnswers({ ...answers, excuse: e.target.value })}
                  placeholder="Type your excuse..."
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-400 focus:outline-none text-gray-700"
                />
              </div>

              <button
                onClick={() => setStage('reflect')}
                disabled={!answers.procrastinating || !answers.excuse || answers.procrastinating.length < 5 || answers.excuse.length < 5}
                className={`w-full py-4 rounded-xl transition-all font-semibold ${
                  answers.procrastinating && answers.excuse && answers.procrastinating.length >= 5 && answers.excuse.length >= 5
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg cursor-pointer'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Continue
              </button>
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
                <h4 className="text-sm uppercase tracking-wide text-blue-600 mb-2">What You're Putting Off:</h4>
                <p className="text-lg text-gray-800 italic">"{answers.procrastinating}"</p>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-wide text-blue-600 mb-2">Your Excuse:</h4>
                <p className="text-lg text-gray-800 italic">"{answers.excuse}"</p>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-wide text-blue-600 mb-2">Time Remaining:</h4>
                <p className="text-lg text-gray-800">
                  Approximately <span className="font-bold text-blue-600">{daysLeft.toLocaleString()}</span> days
                </p>
              </div>
              <div className="bg-blue-50 rounded-2xl p-6 mt-8">
                <p className="text-gray-700 leading-relaxed">
                  Here's the truth: your excuse feels valid. It always does.
                  But if you keep believing it, you'll reach the end of your life and realize you never did this thing.
                </p>
                <p className="text-gray-700 leading-relaxed mt-3">
                  Let's go there now. Let's visit your deathbed.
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
                className={`px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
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
                <h4 className="text-xl font-bold text-blue-600 mb-3">Step 1: Watch Time Rush Forward</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  You'll see a timeline of your life. Watch yourself age from now until 80.
                  Feel the years slipping by, faster than you thought possible.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-blue-600 mb-3">Step 2: Arrive at Your Deathbed</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  You're at the end now. This is it. You're looking back on your life.
                  You never did the thing you kept putting off: <span className="italic font-semibold">"{answers.procrastinating}"</span>.
                </p>
                <p className="text-gray-700 leading-relaxed mt-3">
                  You kept telling yourself: <span className="italic font-semibold">"{answers.excuse}"</span>.
                  And now it's too late. Really feel that regret.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-blue-600 mb-3">Step 3: Return to the Present</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  But then you'll realize: it's NOT too late. Not yet.
                  You'll come back to this moment — right now — with renewed urgency.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-blue-600 mb-3">Step 4: Feel the Force</h4>
                <p className="text-lg text-gray-700 leading-relaxed">
                  You'll feel <span className="font-semibold">Urgency</span> — the force that makes you act.
                  Your excuse won't matter anymore. You'll know what you need to do.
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
                className={`px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-lg font-semibold rounded-full shadow-lg transition-all ${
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
              What you're about to experience is powerful. Let's center ourselves.
            </p>

            <motion.div
              animate={{
                scale: breathCount % 2 === 0 ? [1, 1.3, 1] : [1, 0.7, 1],
              }}
              transition={{ duration: 4, ease: "easeInOut" }}
              className="w-56 h-56 mx-auto mb-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center shadow-2xl"
            >
              <span className="text-white text-2xl font-semibold">
                {breathCount % 2 === 0 ? "Breathe In" : "Breathe Out"}
              </span>
            </motion.div>

            <motion.button
              animate={{
                opacity: canContinue ? 1 : 0.4,
              }}
              onClick={() => canContinue && handleStartTimeline()}
              disabled={!canContinue}
              className={`px-10 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-full shadow-lg transition-all ${
                canContinue ? 'cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              {canContinue ? "Begin the Tool" : "Breathing..."}
            </motion.button>
          </motion.div>
        )}

        {/* TIMELINE RUSHING FORWARD */}
        {stage === 'timeline' && (
          <motion.div
            key="timeline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 w-full max-w-4xl text-center"
          >
            <motion.h3
              animate={{ opacity: [1, 0.6, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-3xl font-bold mb-12 text-gray-800"
            >
              Time is passing...
            </motion.h3>

            <div className="relative h-64 flex items-center justify-center">
              {/* Timeline */}
              <div className="absolute inset-x-0 top-1/2 h-2 bg-gray-300 rounded-full">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                  style={{ width: `${timelinePosition}%` }}
                />
              </div>

              {/* Age Markers */}
              <div className="absolute inset-x-0 top-1/2 flex justify-between px-4">
                <div className="text-center">
                  <div className="text-4xl mb-2">👶</div>
                  <div className="text-sm text-gray-600 font-semibold">Birth</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-2">🧑</div>
                  <div className="text-sm text-gray-600 font-semibold">Now ({answers.age})</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-2">👴</div>
                  <div className="text-sm text-gray-600 font-semibold">80</div>
                </div>
              </div>

              {/* Current Age Indicator */}
              <motion.div
                className="absolute text-6xl"
                animate={{ x: (timelinePosition / 100) * 600 - 300 }}
                style={{ top: '40%' }}
              >
                🏃
              </motion.div>

              {/* Years Flying By */}
              <motion.div
                className="absolute bottom-0 text-6xl font-bold text-blue-600"
                key={Math.floor(timelinePosition)}
              >
                {Math.min(answers.age + Math.floor((timelinePosition / 100) * yearsLeft), lifeExpectancy)}
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* DEATHBED */}
        {stage === 'deathbed' && (
          <motion.div
            key="deathbed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 max-w-3xl text-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="mb-12"
            >
              <div className="text-9xl mb-8 grayscale opacity-60">🛏️</div>
              <h2 className="text-5xl font-bold mb-6 text-gray-300">
                Your Deathbed
              </h2>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                This is the end of your life. You're lying here, looking back...
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-10 mb-8 space-y-6"
            >
              <p className="text-gray-300 text-lg leading-relaxed">
                All those years, you kept telling yourself:
              </p>
              <p className="text-xl text-gray-200 italic font-semibold">
                "{answers.excuse}"
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mt-6">
                And you never did it. You never:
              </p>
              <p className="text-2xl text-gray-100 font-bold">
                "{answers.procrastinating}"
              </p>
              <div className="bg-gray-900/50 rounded-2xl p-6 mt-8">
                <p className="text-2xl text-gray-100 font-bold">
                  Now it's too late.
                </p>
                <p className="text-lg text-gray-300 mt-4">
                  The excuse that felt so valid — it kept you from living the life you wanted.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
            >
              <p className="text-2xl text-gray-300 mb-8">
                Sit with this feeling for a moment...
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStage('pause')}
                className="px-12 py-4 bg-gradient-to-r from-gray-600 to-gray-700 text-white text-lg font-semibold rounded-full shadow-2xl"
              >
                Continue
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {/* PAUSE TO SIT WITH FEELING */}
        {stage === 'pause' && (
          <motion.div
            key="pause"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 max-w-3xl text-center"
          >
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-8xl mb-8 grayscale opacity-40"
            >
              💭
            </motion.div>
            <h3 className="text-4xl font-bold mb-8 text-gray-300">
              Feel the Regret
            </h3>
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-10 mb-8">
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                This is what it feels like to reach the end and realize you wasted your time.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed">
                Your excuse — "{answers.excuse}" — it doesn't matter anymore.
                It never did. It was just fear dressed up as reason.
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
            >
              <p className="text-2xl text-gray-300 mb-8">
                But wait... it's not too late YET.
              </p>
              <motion.button
                animate={{
                  opacity: canContinue ? 1 : 0.4,
                  scale: canContinue ? [1, 1.05, 1] : 1,
                }}
                transition={{ duration: 1, repeat: Infinity }}
                whileHover={canContinue ? { scale: 1.1 } : {}}
                whileTap={canContinue ? { scale: 0.95 } : {}}
                onClick={() => canContinue && setStage('return')}
                disabled={!canContinue}
                className={`px-12 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-lg font-semibold rounded-full shadow-2xl transition-all ${
                  canContinue ? 'cursor-pointer' : 'cursor-not-allowed'
                }`}
              >
                {canContinue ? "Return to the Present" : "Reflecting..."}
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {/* RETURN TO PRESENT */}
        {stage === 'return' && (
          <motion.div
            key="return"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 max-w-3xl text-center"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-9xl mb-8"
            >
              ⚡
            </motion.div>
            <h2 className="text-5xl font-bold mb-8 text-gray-800">
              You're Back. Right Now.
            </h2>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl space-y-6 mb-8">
              <p className="text-xl text-gray-700 leading-relaxed">
                You have <span className="font-bold text-blue-600">{daysLeft.toLocaleString()} days</span> left (if you live to 80).
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Each day matters. Each moment is precious.
                The future you just visited — where you die with regret — that doesn't have to happen.
              </p>
              <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-8">
                <p className="text-2xl font-bold text-gray-800 mb-4">
                  What will you do TODAY?
                </p>
                <p className="text-lg text-gray-700">
                  Not tomorrow. Not next week. <span className="font-bold">TODAY</span>.
                </p>
              </div>
              <div className="bg-blue-50 rounded-2xl p-6">
                <p className="text-gray-700 leading-relaxed mb-3">
                  <span className="font-semibold">Your task:</span> {answers.procrastinating}
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <span className="font-semibold">Your old excuse:</span> {answers.excuse}
                </p>
                <p className="text-xl font-bold text-blue-600">
                  The excuse doesn't matter anymore. ACT NOW.
                </p>
              </div>
            </div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStage('complete')}
              className="px-12 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-lg font-semibold rounded-full shadow-lg"
            >
              I Feel the Urgency
            </motion.button>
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
              🔥
            </motion.div>
            <h2 className="text-5xl font-bold mb-6 text-gray-800">
              You Feel the Urgency
            </h2>
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 mb-8">
              <p className="text-xl text-gray-700 mb-4 leading-relaxed">
                You've created Jeopardy — the force that makes you act.
              </p>
              <p className="text-lg text-gray-600 mb-4">
                Use this feeling. Don't let it fade. Your life is happening RIGHT NOW.
              </p>
              <p className="text-base text-gray-600">
                You've activated <span className="font-bold text-blue-600">Urgency</span>
              </p>
            </div>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onComplete}
              className="mt-4 px-10 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-lg font-semibold rounded-full shadow-lg"
            >
              Complete
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
