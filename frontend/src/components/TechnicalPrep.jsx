
import { useState } from 'react'
import { Code, BookOpen } from 'lucide-react'

const topics = {
  Python: [
    'What is Python?',
    'What are Python data types?',
    'Difference between list and tuple?',
    'What is a function?',
    'Explain OOP concepts in Python.'
  ],
  JavaScript: [
    'What is JavaScript?',
    'Difference between let, const and var?',
    'What is DOM?',
    'What is an arrow function?',
    'What is async and await?'
  ],
  Java: [
    'What is Java?',
    'What is JVM?',
    'What is inheritance?',
    'Difference between overloading and overriding?',
    'What is exception handling?'
  ],
  'C++': [
    'What is C++?',
    'What is a pointer?',
    'What is a constructor?',
    'What is polymorphism?',
    'What is the difference between C and C++?'
  ],
  DBMS: [
    'What is DBMS?',
    'What is a primary key?',
    'What is a foreign key?',
    'What is normalization?',
    'What is SQL?'
  ],
  OOPs: [
    'What is OOP?',
    'Explain encapsulation.',
    'What is inheritance?',
    'What is abstraction?',
    'What is polymorphism?'
  ]
}

function TechnicalPrep() {
  const [selectedTopic, setSelectedTopic] = useState('Python')
  const [search, setSearch] = useState('')

  const filteredQuestions = topics[selectedTopic].filter(question =>
    question.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="technical-page">
      <div className="technical-heading">
        <h1>Technical Preparation</h1>
        <p>Improve your technical knowledge with interview questions.</p>
      </div>

      <div className="topic-buttons">
        {Object.keys(topics).map(topic => (
          <button
            key={topic}
            className={selectedTopic === topic ? 'topic-active' : ''}
            onClick={() => {
              setSelectedTopic(topic)
              setSearch('')
            }}
          >
            {topic}
          </button>
        ))}
      </div>

      <div className="technical-card">
        <div className="technical-card-heading">
          <Code size={24} />
          <h2>{selectedTopic} Interview Questions</h2>
        </div>

        <input
          type="text"
          placeholder="Search questions..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="technical-search"
        />

        <div className="technical-questions">
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((question, index) => (
              <div className="technical-question" key={question}>
                <BookOpen size={19} />
                <span>{index + 1}. {question}</span>
              </div>
            ))
          ) : (
            <p>No questions found.</p>
          )}
        </div>

        <p className="question-count">
          Total questions: {filteredQuestions.length}
        </p>
      </div>
    </div>
  )
}

export default TechnicalPrep
