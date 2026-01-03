import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Education({ onRestart }) {
  const [expandedSection, setExpandedSection] = useState(null)

  const sections = [
    {
      id: 'what',
      title: 'What is Active Love?',
      icon: '💭',
      content: `Active Love is one of five therapeutic tools created by psychiatrist Phil Stutz and psychotherapist Barry Michels. It's designed to help you break free from the mental prison of resentment, anger, and rumination about unfair situations.

Unlike passive acceptance or forced forgiveness, Active Love is an active practice of sending compassionate energy outward, which paradoxically frees YOU from suffering.`
    },
    {
      id: 'when',
      title: 'When to Use This Tool',
      icon: '⏰',
      content: `Use Active Love whenever you find yourself:

• Replaying arguments in your mind
• Feeling stuck in anger toward someone
• Ruminating about how you've been wronged
• Unable to stop thinking about unfair treatment
• Holding a grudge that's affecting your peace
• Feeling trapped in resentment

The tool works best when used immediately as these thoughts arise, preventing you from descending into the "mental maze" of anger.`
    },
    {
      id: 'how',
      title: 'The Science Behind It',
      icon: '🧠',
      content: `Active Love works by leveraging the psychological principle of "Outflow" - the expansion of consciousness beyond the self.

When we're hurt, our natural response is to contract inward, focusing on our pain and grievances. This creates a negative feedback loop of rumination. By consciously choosing to send positive energy outward, we:

1. Interrupt the rumination cycle
2. Shift from victim to active agent
3. Activate compassion circuits in the brain
4. Create psychological distance from the hurt
5. Connect to something larger than ourselves

Neuroscience shows that practicing compassion activates the parasympathetic nervous system, reducing stress hormones and promoting emotional regulation.`
    },
    {
      id: 'practice',
      title: 'How to Practice Daily',
      icon: '📅',
      content: `For maximum benefit, integrate Active Love into your daily routine:

MORNING: Start your day by sending love to anyone you're holding resentment toward. Even 30 seconds makes a difference.

WHEN TRIGGERED: The moment you notice anger or resentment arising, use the tool immediately. Don't wait.

BEFORE BED: Review your day. Did anyone upset you? Practice Active Love before sleeping to prevent rumination.

CONSISTENCY MATTERS: Like any skill, Active Love gets more powerful with practice. Users report that after 2-3 weeks of daily practice, their default response to conflict begins to shift.`
    },
    {
      id: 'misconceptions',
      title: 'Common Misconceptions',
      icon: '❌',
      content: `"This means I'm letting them off the hook"
→ Active Love is for YOUR freedom, not theirs. You're releasing yourself from the prison of resentment.

"I need to feel it to be authentic"
→ Active Love is an action, not an emotion. You don't have to feel loving to practice sending love.

"This is spiritual bypassing"
→ This isn't about denying your anger. It's about using your anger as fuel to activate a higher force.

"It didn't work the first time"
→ This is a practice, not a magic spell. The more you use it, the more effective it becomes.`
    },
    {
      id: 'book',
      title: 'About "The Tools"',
      icon: '📖',
      content: `"The Tools: Transform Your Problems into Courage, Confidence, and Creativity" was written by Phil Stutz and Barry Michels, two Los Angeles-based therapists whose clients include top performers, creatives, and business leaders.

The book presents five tools in total:
1. The Reversal of Desire (facing pain)
2. Active Love (dissolving resentment)
3. Inner Authority (building confidence)
4. The Grateful Flow (combating negativity)
5. Jeopardy (creating urgency)

Each tool takes 3-5 seconds to use and harnesses a specific psychological "force" to create immediate change.

The book became a New York Times bestseller and has helped thousands transform their relationship with difficult emotions.`
    }
  ]

  const toggleSection = (id) => {
    setExpandedSection(expandedSection === id ? null : id)
  }

  return (
    <div className="min-h-screen py-12 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl font-bold mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent"
          >
            Learn More About Active Love
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-600"
          >
            Deepen your understanding of this powerful tool
          </motion.p>
        </div>

        {/* Accordion Sections */}
        <div className="space-y-4 mb-12">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{section.icon}</span>
                  <h3 className="text-2xl font-bold text-gray-800">{section.title}</h3>
                </div>
                <motion.span
                  animate={{ rotate: expandedSection === section.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-3xl text-gray-400"
                >
                  ↓
                </motion.span>
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: expandedSection === section.id ? 'auto' : 0,
                  opacity: expandedSection === section.id ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-6 text-gray-700 leading-relaxed whitespace-pre-line">
                  {section.content}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Resources */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 mb-8"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Further Resources</h3>
          <ul className="space-y-3 text-gray-700">
            <li>📚 Read the full book: "The Tools" by Phil Stutz & Barry Michels</li>
            <li>🎬 Watch the Netflix documentary: "Stutz" (2022)</li>
            <li>🌐 Visit the official website: thetoolsbook.com</li>
            <li>🎧 Listen to interviews with Phil Stutz on various podcasts</li>
          </ul>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="flex justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRestart}
            className="px-12 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-lg font-semibold rounded-full shadow-lg"
          >
            Practice Again
          </motion.button>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center text-sm text-gray-500 mt-8"
        >
          This app is an educational tool inspired by "The Tools" and is not a substitute
          for professional mental health care. If you're struggling with serious emotional
          issues, please consult a licensed therapist.
        </motion.p>
      </motion.div>
    </div>
  )
}
