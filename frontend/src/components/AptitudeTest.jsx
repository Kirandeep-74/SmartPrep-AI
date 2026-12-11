
import { useState, useEffect } from 'react'

const aptitudeQuestions = [
  {
    question: "What is 25% of 200?",
    options: ["25", "40", "50", "75"],
    answer: "50",
    category: "Quantitative"
  },
  {
    question: "Find the next number: 2, 4, 8, 16, ?",
    options: ["20", "24", "32", "36"],
    answer: "32",
    category: "Logical Reasoning"
  },
  {
    question: "If 5 pens cost ₹50, what is the cost of 8 pens?",
    options: ["₹60", "₹70", "₹80", "₹90"],
    answer: "₹80",
    category: "Quantitative"
  },
  {
    question: "Which number is different: 2, 4, 6, 9, 10?",
    options: ["2", "6", "9", "10"],
    answer: "9",
    category: "Logical Reasoning"
  },
  {
    question: "A person walks 5 km North and then 5 km South. Where is he now?",
    options: ["North", "South", "Starting point", "East"],
    answer: "Starting point",
    category: "Logical Reasoning"
  },
  {
    question: "What is the average of 10, 20 and 30?",
    options: ["15", "20", "25", "30"],
    answer: "20",
    category: "Quantitative"
  },
  {
    question: "If today is Monday, what day will it be after 10 days?",
    options: ["Wednesday", "Thursday", "Friday", "Saturday"],
    answer: "Thursday",
    category: "Logical Reasoning"
  },
  {
    question: "What is 15 × 12?",
    options: ["160", "170", "180", "190"],
    answer: "180",
    category: "Quantitative"
  },
  {
    question: "Complete the series: 1, 4, 9, 16, ?",
    options: ["20", "25", "30", "36"],
    answer: "25",
    category: "Logical Reasoning"
  },
  {
    question: "A train travels 60 km in 1 hour. How far will it travel in 3 hours?",
    options: ["120 km", "150 km", "180 km", "200 km"],
    answer: "180 km",
    category: "Quantitative"
  }
]

function AptitudeTest() {
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState({})
  const [time, setTime] = useState(300)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (!started || finished) return

    const timer = setInterval(() => {
      setTime(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          setFinished(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [started, finished])

  const formatTime = () => {
    const minutes = Math.floor(time / 60)
    const seconds = time % 60
    return `${minutes}:${String(seconds).padStart(2, '0')}`
  }

  const startTest = () => {
    setCurrent(0)
    setSelected({})
    setTime(300)
    setFinished(false)
    setStarted(true)
  }

  const score = aptitudeQuestions.reduce((total, question, index) => {
    return total + (selected[index] === question.answer ? 1 : 0)
  }, 0)

  const saveResult = () => {
    const history = JSON.parse(
      localStorage.getItem('aptitudeHistory') || '[]'
    )

    const result = {
      score,
      totalQuestions: aptitudeQuestions.length,
      percentage: Math.round(
        (score / aptitudeQuestions.length) * 100
      ),
      date: new Date().toLocaleString()
    }

    history.push(result)

    localStorage.setItem(
      'aptitudeHistory',
      JSON.stringify(history)
    )
  
  window.dispatchEvent(new Event('storage'))
  }

  const finishTest = () => {
    if (finished) return

    saveResult()
    setFinished(true)
  }

  const nextQuestion = () => {
    if (current < aptitudeQuestions.length - 1) {
      setCurrent(current + 1)
    } else {
      finishTest()
    }
  }

  if (finished) {
    return (
      <div className="aptitude-page">
        <div className="aptitude-card result-card">
          <div className="result-icon">🏆</div>
          <h1>Test Completed!</h1>
          <p>Your aptitude test result</p>

          <h2>{score} / {aptitudeQuestions.length}</h2>

          <h3>
            {Math.round(score / aptitudeQuestions.length * 100)}% Score
          </h3>

          <p>
            {score >= 8
              ? 'Excellent performance! Keep it up.'
              : score >= 5
              ? 'Good effort! Keep practicing.'
              : 'Keep learning and try again!'}
          </p>

          <button onClick={startTest}>Try Again ↻</button>
        </div>
      </div>
    )
  }

  if (!started) {
    return (
      <div className="aptitude-page">
        <div className="aptitude-heading">
          <h1>🧠 Aptitude Test</h1>
          <p>Test your logical reasoning and problem-solving skills.</p>
        </div>

        <div className="aptitude-card">
          <div className="aptitude-icon">📝</div>
          <h2>Ready for the Challenge?</h2>
          <p>10 Multiple Choice Questions</p>
          <p>Time Limit: 5 Minutes</p>
          <p>Topics: Quantitative Aptitude & Logical Reasoning</p>
          <button onClick={startTest}>Start Test →</button>
        </div>
      </div>
    )
  }

  const question = aptitudeQuestions[current]

  return (
    <div className="aptitude-page">
      <div className="aptitude-heading">
        <h1>🧠 Aptitude Test</h1>
        <p>Question {current + 1} of {aptitudeQuestions.length}</p>
      </div>

      <div className="aptitude-card">
        <div className="aptitude-top">
          <span>{question.category}</span>
          <span>⏱ {formatTime()}</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${((current + 1) / aptitudeQuestions.length) * 100}%`
            }}
          />
        </div>

        <h2>{question.question}</h2>

        <div className="aptitude-options">
          {question.options.map(option => (
            <button
              key={option}
              className={
                selected[current] === option ? 'selected-option' : ''
              }
              onClick={() => setSelected({
                ...selected,
                [current]: option
              })}
            >
              {option}
            </button>
          ))}
        </div>

        <button
          className="next-question-btn"
          onClick={nextQuestion}
          disabled={!selected[current]}
        >
          {current === aptitudeQuestions.length - 1
            ? 'Finish Test →'
            : 'Next Question →'}
        </button>
      </div>
    </div>
  )
}

export default AptitudeTest
