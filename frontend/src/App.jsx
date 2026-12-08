
import { useEffect, useState } from 'react'
import './App.css'

import MockInterview from './components/MockInterview'
import AptitudeTest from './components/AptitudeTest'
import TechnicalPrep from './components/TechnicalPrep'
import ResumeAnalyzer from './components/ResumeAnalyzer'
import CodingPractice from './components/CodingPractice'
import Performance from './components/Performance'

function App() {
  const [serverStatus, setServerStatus] = useState('Checking...')
  const [activePage, setActivePage] = useState('Dashboard')

  // Fetch backend status
  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then(res => res.json())
      .then(data => setServerStatus(data.message))
      .catch(() => setServerStatus('Backend Offline'))
  }, [])

  // Read dashboard statistics from LocalStorage
  const getDashboardStats = () => {
    try {
      const interviews = JSON.parse(
        localStorage.getItem('interviewHistory') || '[]'
      )

      const aptitude = JSON.parse(
        localStorage.getItem('aptitudeHistory') || '[]'
      )

      const coding = JSON.parse(
        localStorage.getItem('codingHistory') || '[]'
      )

      const average = aptitude.length
        ? Math.round(
            aptitude.reduce((sum, item) => {
              const percentage = item.percentage !== undefined
                ? Number(item.percentage)
                : (Number(item.score || 0) /
                    Number(item.totalQuestions || 10)) * 100

              return sum + percentage
            }, 0) / aptitude.length
          )
        : 0

      return {
        interviews: interviews.length,
        coding: coding.length,
        aptitude: aptitude.length,
        average
      }
    } catch (error) {
      console.error('Error reading dashboard statistics:', error)

      return {
        interviews: 0,
        coding: 0,
        aptitude: 0,
        average: 0
      }
    }
  }

  // Recalculate statistics whenever the page changes
  const dashboardStats = getDashboardStats()

  const menuItems = [
    { name: 'Dashboard', icon: '⌂' },
    { name: 'Mock Interview', icon: '🎤' },
    { name: 'Technical Prep', icon: '📚' },
    { name: 'Aptitude Test', icon: '🧠' },
    { name: 'Resume Analyzer', icon: '📄' },
    { name: 'Coding Practice', icon: '💻' },
    { name: 'Performance', icon: '📊' }
  ]

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <h2>🚀 SmartPrep AI</h2>

        <nav>
          {menuItems.map(item => (
            <a
              key={item.name}
              href="#"
              className={activePage === item.name ? 'active' : ''}
              onClick={e => {
                e.preventDefault()
                setActivePage(item.name)
              }}
            >
              {item.icon} {item.name}
            </a>
          ))}
        </nav>

        <div className="profile">
          <div className="avatar">K</div>

          <div>
            <strong>Student</strong>
            <p>Free Account</p>
          </div>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main">

        {activePage === 'Mock Interview' ? (

          <MockInterview />

        ) : activePage === 'Technical Prep' ? (

          <TechnicalPrep />

        ) : activePage === 'Aptitude Test' ? (

          <AptitudeTest />

        ) : activePage === 'Resume Analyzer' ? (

          <ResumeAnalyzer />

        ) : activePage === 'Coding Practice' ? (

          <CodingPractice />

        ) : activePage === 'Performance' ? (

          <Performance />

        ) : activePage === 'Dashboard' ? (

          <>
            {/* Dashboard Header */}
            <header>

              <div>
                <h1>Dashboard</h1>
                <p>
                  Welcome back! Ready to prepare for your dream job?
                </p>
              </div>

              <button
                className="start-btn"
                onClick={() => setActivePage('Mock Interview')}
              >
                Start Practice →
              </button>

            </header>

            {/* Welcome Section */}
            <section className="welcome">

              <div>
                <span>YOUR CAREER STARTS HERE</span>

                <h2>
                  Prepare Smarter.
                  <br />
                  Interview Better.
                </h2>

                <p>
                  Build confidence, improve your skills and crack your next
                  interview with SmartPrep AI.
                </p>

                <button
                  onClick={() => setActivePage('Mock Interview')}
                >
                  Explore Preparation →
                </button>
              </div>

              <div className="welcome-icon">
                🎯
              </div>

            </section>

            {/* Backend Status */}
            <div className="server-status">
              <span className="status-dot"></span>
              Backend Status: {serverStatus}
            </div>

            {/* Dynamic Statistics */}
            <h2 className="section-title">
              Your Overview
            </h2>

            <section className="stats">

              <div className="stat-card">
                <span>📝</span>
                <p>Total Interviews</p>
                <h2>{dashboardStats.interviews}</h2>
              </div>

              <div className="stat-card">
                <span>💻</span>
                <p>Coding Problems</p>
                <h2>{dashboardStats.coding}</h2>
              </div>

              <div className="stat-card">
                <span>🧠</span>
                <p>Aptitude Tests</p>
                <h2>{dashboardStats.aptitude}</h2>
              </div>

              <div className="stat-card">
                <span>⭐</span>
                <p>Average Score</p>
                <h2>{dashboardStats.average}%</h2>
              </div>

            </section>

            {/* Practice Modules */}
            <h2 className="section-title">
              Practice Modules
            </h2>

            <section className="modules">

              <div className="module-card">
                <span>🎤</span>
                <h3>Mock Interview</h3>
                <p>
                  Practice interview questions and get instant feedback.
                </p>

                <a
                  href="#"
                  onClick={e => {
                    e.preventDefault()
                    setActivePage('Mock Interview')
                  }}
                >
                  Start Now →
                </a>
              </div>

              <div className="module-card">
                <span>📚</span>
                <h3>Technical Preparation</h3>
                <p>
                  Improve your programming and technical knowledge.
                </p>

                <a
                  href="#"
                  onClick={e => {
                    e.preventDefault()
                    setActivePage('Technical Prep')
                  }}
                >
                  Explore →
                </a>
              </div>

              <div className="module-card">
                <span>🧠</span>
                <h3>Aptitude Test</h3>
                <p>
                  Test your logical reasoning and problem-solving skills.
                </p>

                <a
                  href="#"
                  onClick={e => {
                    e.preventDefault()
                    setActivePage('Aptitude Test')
                  }}
                >
                  Take Test →
                </a>
              </div>

              <div className="module-card">
                <span>📄</span>
                <h3>Resume Analyzer</h3>
                <p>
                  Analyze your resume and discover missing skills.
                </p>

                <a
                  href="#"
                  onClick={e => {
                    e.preventDefault()
                    setActivePage('Resume Analyzer')
                  }}
                >
                  Analyze →
                </a>
              </div>

              <div className="module-card">
                <span>💻</span>
                <h3>Coding Practice</h3>
                <p>
                  Solve programming challenges and improve coding logic.
                </p>

                <a
                  href="#"
                  onClick={e => {
                    e.preventDefault()
                    setActivePage('Coding Practice')
                  }}
                >
                  Start Coding →
                </a>
              </div>

              <div className="module-card">
                <span>📊</span>
                <h3>Performance</h3>
                <p>
                  Track your preparation progress and practice activities.
                </p>

                <a
                  href="#"
                  onClick={e => {
                    e.preventDefault()
                    setActivePage('Performance')
                  }}
                >
                  View Performance →
                </a>
              </div>

            </section>

          </>

        ) : (

          <div className="setup-card">

            <h2>
              {menuItems.find(item => item.name === activePage)?.icon}{' '}
              {activePage}
            </h2>

            <p>
              This module is coming soon. Stay tuned!
            </p>

          </div>

        )}

      </main>

    </div>
  )
}

export default App
