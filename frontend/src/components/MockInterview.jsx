
import { useState } from 'react'
import { Send, RotateCcw } from 'lucide-react'
import questions from '../data/question'

function MockInterview() {
  const [role, setRole] = useState('Python Developer')
  const [difficulty, setDifficulty] = useState('Easy')
  const [started, setStarted] = useState(false)
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState('')

  const questionList = questions[role][difficulty]
  const currentQuestion = questionList[index]

  const startInterview = () => {
    setIndex(0)
    setAnswer('')
    setFeedback('')
    setStarted(true)
  }

  const submitAnswer = () => {
    if (!answer.trim()) {
      setFeedback('Please write your answer first.')
      return
    }

    if (answer.trim().split(/\s+/).length < 10) {
      setFeedback(
        'Try to explain your answer in more detail. Add examples and key points.'
      )
    } else {
      setFeedback(
        'Good effort! Your answer has a reasonable explanation. Keep practicing and add practical examples.'
      )
    }
  }

  const saveInterviewResult = () => {
    const history = JSON.parse(
      localStorage.getItem('interviewHistory') || '[]'
    )

    const result = {
      role,
      difficulty,
      questionsAttempted: questionList.length,
      date: new Date().toLocaleString()
    }

    history.push(result)

    localStorage.setItem(
      'interviewHistory',
      JSON.stringify(history)
    )
  
  window.dispatchEvent(new Event('storage'))
  }

  const nextQuestion = () => {
    if (index < questionList.length - 1) {
      setIndex(index + 1)
      setAnswer('')
      setFeedback('')
    } else {
      saveInterviewResult()
      setStarted(false)
      setAnswer('')
      setFeedback('')
      setIndex(0)

      alert('Interview completed! Your result has been saved. Great work!')
    }
  }

  return (
    <div className="interview-page">

      <div className="interview-heading">
        <h1>🎤 Mock Interview</h1>
        <p>Practice interview questions and improve your confidence.</p>
      </div>

      {!started ? (

        <div className="setup-card">
          <h2>Setup Your Interview</h2>

          <label>Choose Job Role</label>

          <select
            value={role}
            onChange={e => setRole(e.target.value)}
          >
            {Object.keys(questions).map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <label>Choose Difficulty</label>

          <select
            value={difficulty}
            onChange={e => setDifficulty(e.target.value)}
          >
            {['Easy', 'Medium', 'Hard'].map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <button onClick={startInterview}>
            Start Interview →
          </button>
        </div>

      ) : (

        <div className="question-card">

          <div className="question-top">
            <span>{role}</span>
            <span>{difficulty}</span>
          </div>

          <p className="question-number">
            Question {index + 1} of {questionList.length}
          </p>

          <h2>{currentQuestion}</h2>

          <textarea
            value={answer}
            onChange={e => setAnswer(e.target.value)}
            placeholder="Write your answer here..."
            rows="7"
          />

          <div className="interview-actions">

            <button onClick={submitAnswer}>
              <Send size={17} /> Submit Answer
            </button>

            <button
              className="reset-btn"
              onClick={() => {
                setAnswer('')
                setFeedback('')
              }}
            >
              <RotateCcw size={17} /> Clear
            </button>

          </div>

          {feedback && (
            <div className="feedback-box">
              <h3>AI Feedback</h3>
              <p>{feedback}</p>
            </div>
          )}

          {feedback && answer.trim().split(/\s+/).length >= 10 && (
            <button className="next-btn" onClick={nextQuestion}>
              {index === questionList.length - 1
                ? 'Complete Interview ✓'
                : 'Next Question →'}
            </button>
          )}

        </div>

      )}

    </div>
  )
}

export default MockInterview
