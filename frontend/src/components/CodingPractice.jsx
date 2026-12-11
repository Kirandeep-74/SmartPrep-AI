
import { useState } from 'react'
import {
  Code2,
  Play,
  RotateCcw,
  CheckCircle,
  XCircle
} from 'lucide-react'

const codingQuestions = [
  {
    title: 'Add Two Numbers',
    difficulty: 'Easy',
    description: 'Write a program to add two numbers.',
    example: 'Input: 5, 10\nOutput: 15',
    starterCode: 'a = 5\nb = 10\n\n# Write your code below',
    expected: '15'
  },
  {
    title: 'Check Even or Odd',
    difficulty: 'Easy',
    description: 'Write a program to check whether a number is even or odd.',
    example: 'Input: 7\nOutput: Odd',
    starterCode: 'num = 7\n\n# Write your code below',
    expected: 'Odd'
  },
  {
    title: 'Find Largest Number',
    difficulty: 'Medium',
    description: 'Find the largest among three numbers.',
    example: 'Input: 10, 25, 15\nOutput: 25',
    starterCode: 'a = 10\nb = 25\nc = 15\n\n# Write your code below',
    expected: '25'
  },
  {
    title: 'Reverse a String',
    difficulty: 'Medium',
    description: 'Write a program to reverse a string.',
    example: 'Input: hello\nOutput: olleh',
    starterCode: 'text = "hello"\n\n# Write your code below',
    expected: 'olleh'
  }
]

function CodingPractice() {
  const [selected, setSelected] = useState(0)
  const [code, setCode] = useState(codingQuestions[0].starterCode)
  const [output, setOutput] = useState('')
  const [status, setStatus] = useState('')

  const currentQuestion = codingQuestions[selected]

  const changeQuestion = (index) => {
    setSelected(index)
    setCode(codingQuestions[index].starterCode)
    setOutput('')
    setStatus('')
  }

  const resetCode = () => {
    setCode(currentQuestion.starterCode)
    setOutput('')
    setStatus('')
  }

  // Save successfully solved problems in LocalStorage
  const saveCodingResult = () => {
    const history = JSON.parse(
      localStorage.getItem('codingHistory') || '[]'
    )

    const alreadySolved = history.some(
      item => item.title === currentQuestion.title
    )

    if (!alreadySolved) {
      history.push({
        title: currentQuestion.title,
        difficulty: currentQuestion.difficulty,
        date: new Date().toLocaleString()
      })

      localStorage.setItem(
        'codingHistory',
        JSON.stringify(history)
      )
    }
  window.dispatchEvent(new Event('storage'))
  }

  // Sample evaluator for the four built-in exercises.
  // This does not execute arbitrary Python code.
  const runCode = () => {
    let result = ''

    if (selected === 0) {
      const match = code.match(
        /print\s*\(\s*(\d+)\s*\+\s*(\d+)\s*\)/
      )

      if (match) {
        result = String(Number(match[1]) + Number(match[2]))
      }
    }

    if (selected === 1) {
      const match = code.match(
        /print\s*\(\s*(\d+)\s*%\s*2\s*==\s*0\s*\)/
      )

      if (match) {
        result = Number(match[1]) % 2 === 0 ? 'Even' : 'Odd'
      } else {
        const oddEven = code.match(
          /print\s*\(\s*["'](Even|Odd)["']\s*\)/i
        )

        if (oddEven) {
          result = oddEven[1]
        }
      }
    }

    if (selected === 2) {
      const values = [...code.matchAll(
        /(?:a|b|c)\s*=\s*(\d+)/g
      )].map(match => Number(match[1]))

      const printMatch = code.match(
        /print\s*\(\s*max\s*\(\s*a\s*,\s*b\s*,\s*c\s*\)\s*\)/
      )

      if (values.length >= 3 && printMatch) {
        result = String(Math.max(...values))
      }
    }

    if (selected === 3) {
      const match = code.match(
        /print\s*\(\s*text\s*\[\s*:\s*:\s*-1\s*\]\s*\)/
      )

      if (match) {
        const textMatch = code.match(
          /text\s*=\s*["']([^"']*)["']/
        )

        if (textMatch) {
          result = textMatch[1].split('').reverse().join('')
        }
      }
    }

    if (result === '') {
      setOutput(
        'Could not evaluate this code. Try the expected Python solution format.'
      )
      setStatus('error')
      return
    }

    setOutput(result)

    if (result === currentQuestion.expected) {
      setStatus('success')
      saveCodingResult()
    } else {
      setStatus('error')
    }
  }

  return (
    <div className="coding-page">

      <div className="coding-heading">
        <h1>⌨️ Coding Practice</h1>
        <p>
          Practice programming problems and improve your coding skills.
        </p>
      </div>

      <div className="coding-layout">

        <div className="coding-question-list">
          <h3>Questions</h3>

          {codingQuestions.map((question, index) => (
            <button
              key={question.title}
              className={selected === index ? 'coding-active' : ''}
              onClick={() => changeQuestion(index)}
            >
              <Code2 size={18} />
              <span>{question.title}</span>
              <small>{question.difficulty}</small>
            </button>
          ))}
        </div>

        <div className="coding-workspace">

          <div className="coding-problem">
            <span>{currentQuestion.difficulty}</span>
            <h2>{currentQuestion.title}</h2>
            <p>{currentQuestion.description}</p>
            <pre>{currentQuestion.example}</pre>
          </div>

          <div className="coding-editor">

            <div className="editor-header">
              <strong>Python Editor</strong>

              <button onClick={resetCode}>
                <RotateCcw size={16} /> Reset
              </button>
            </div>

            <textarea
              value={code}
              onChange={e => {
                setCode(e.target.value)
                setOutput('')
                setStatus('')
              }}
              spellCheck="false"
              placeholder="Write your Python code here..."
            />

            <button
              className="run-code-btn"
              onClick={runCode}
            >
              <Play size={18} /> Run Sample Check
            </button>

            <div className="coding-output">
              <h3>Output</h3>

              {output ? (
                <>
                  <pre>{output}</pre>

                  {status === 'success' ? (
                    <p className="coding-success">
                      <CheckCircle size={18} />
                      Sample answer matched! Problem saved.
                    </p>
                  ) : (
                    <p className="coding-error">
                      <XCircle size={18} />
                      Sample answer did not match.
                    </p>
                  )}
                </>
              ) : (
                <p>Your output will appear here.</p>
              )}
            </div>

          </div>
        </div>
      </div>

      <p className="coding-note">
        Note: This beginner version checks a few predefined Python patterns.
        It is not a full Python compiler or code execution environment.
      </p>

    </div>
  )
}

export default CodingPractice
