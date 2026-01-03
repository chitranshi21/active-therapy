import { useState } from 'react'
import ToolSelector from './components/ToolSelector'
import MoodCheck from './components/MoodCheck'
import ActiveLoveTool from './components/ActiveLoveTool'
import ReversalDesireTool from './components/ReversalDesireTool'
import InnerAuthorityTool from './components/InnerAuthorityTool'
import GratefulFlowTool from './components/GratefulFlowTool'
import JeopardyTool from './components/JeopardyTool'
import Reflection from './components/Reflection'

const toolComponents = {
  'active-love': ActiveLoveTool,
  'reversal-desire': ReversalDesireTool,
  'inner-authority': InnerAuthorityTool,
  'grateful-flow': GratefulFlowTool,
  'jeopardy': JeopardyTool
}

const toolsWithMoodTracking = ['active-love', 'reversal-desire', 'inner-authority']

function App() {
  const [stage, setStage] = useState('selector') // selector, mood-before, tool, mood-after, reflection
  const [selectedTool, setSelectedTool] = useState(null)
  const [moodBefore, setMoodBefore] = useState(null)
  const [moodAfter, setMoodAfter] = useState(null)

  const handleToolSelection = (toolId) => {
    setSelectedTool(toolId)
    // Some tools use mood tracking, others don't
    if (toolsWithMoodTracking.includes(toolId)) {
      setStage('mood-before')
    } else {
      setStage('tool')
    }
  }

  const handleMoodBefore = (mood) => {
    setMoodBefore(mood)
    setStage('tool')
  }

  const handleToolComplete = () => {
    if (toolsWithMoodTracking.includes(selectedTool)) {
      setStage('mood-after')
    } else {
      setStage('reflection')
    }
  }

  const handleMoodAfter = (mood) => {
    setMoodAfter(mood)
    setStage('reflection')
  }

  const handleRestart = () => {
    setStage('selector')
    setSelectedTool(null)
    setMoodBefore(null)
    setMoodAfter(null)
  }

  const ToolComponent = selectedTool ? toolComponents[selectedTool] : null

  return (
    <div className="min-h-screen">
      {stage === 'selector' && (
        <ToolSelector onSelectTool={handleToolSelection} />
      )}

      {stage === 'mood-before' && (
        <MoodCheck
          title="How are you feeling right now?"
          onComplete={handleMoodBefore}
        />
      )}

      {stage === 'tool' && ToolComponent && (
        <ToolComponent onComplete={handleToolComplete} />
      )}

      {stage === 'mood-after' && (
        <MoodCheck
          title="How do you feel now?"
          onComplete={handleMoodAfter}
        />
      )}

      {stage === 'reflection' && (
        <Reflection
          tool={selectedTool}
          moodBefore={moodBefore}
          moodAfter={moodAfter}
          onRestart={handleRestart}
        />
      )}
    </div>
  )
}

export default App
