
import { useMemo } from 'react'
import {
  BarChart3,
  Trophy,
  Target,
  Code2,
  FileText,
  TrendingUp,
  Award
} from 'lucide-react'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

function Performance() {

  // Read saved activity from LocalStorage
  const stats = useMemo(() => {

    const interviews = JSON.parse(
      localStorage.getItem('interviewHistory') || '[]'
    )

    const aptitude = JSON.parse(
      localStorage.getItem('aptitudeHistory') || '[]'
    )

    const coding = JSON.parse(
      localStorage.getItem('codingHistory') || '[]'
    )

    // Calculate aptitude percentages
    const percentages = aptitude.map(item => {
      if (item.percentage !== undefined) {
        return Number(item.percentage)
      }

      return Math.round(
        (Number(item.score || 0) /
          Number(item.totalQuestions || 10)) * 100
      )
    })

    const average = percentages.length
      ? Math.round(
          percentages.reduce((sum, value) => sum + value, 0) /
          percentages.length
        )
      : 0

    const bestScore = percentages.length
      ? Math.max(...percentages)
      : 0

    const totalActivities =
      interviews.length + aptitude.length + coding.length

    return {
      interviews: interviews.length,
      aptitudeTests: aptitude.length,
      codingProblems: coding.length,
      average,
      bestScore,
      totalActivities
    }

  }, [])

  // Chart data
  const chartData = [
    { name: 'Interviews', value: stats.interviews },
    { name: 'Aptitude Tests', value: stats.aptitudeTests },
    { name: 'Coding Solved', value: stats.codingProblems }
  ]

  // Performance cards
  const cards = [
    {
      title: 'Total Interviews',
      value: stats.interviews,
      icon: <Trophy size={25} />
    },
    {
      title: 'Aptitude Tests',
      value: stats.aptitudeTests,
      icon: <Target size={25} />
    },
    {
      title: 'Coding Problems',
      value: stats.codingProblems,
      icon: <Code2 size={25} />
    },
    {
      title: 'Average Aptitude Score',
      value: `${stats.average}%`,
      icon: <BarChart3 size={25} />
    }
  ]

  return (

    <div className="performance-page">

      {/* Page Heading */}
      <div className="performance-heading">
        <h1>Performance Dashboard</h1>
        <p>
          Track your preparation journey and monitor your progress.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="performance-cards">

        {cards.map((card, index) => (

          <div className="performance-card" key={index}>

            <div className="performance-icon">
              {card.icon}
            </div>

            <p>{card.title}</p>

            <h2>{card.value}</h2>

          </div>

        ))}

      </div>

      {/* Activity Summary */}
      <div className="performance-chart-card">

        <h2>
          <TrendingUp size={22} /> Practice Activity
        </h2>

        <p>
          Your completed activities across different modules.
        </p>

        {stats.totalActivities > 0 ? (

          <div className="performance-chart">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={chartData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <YAxis allowDecimals={false} />

                <Tooltip />

                <Bar
                  dataKey="value"
                  fill="#a78bfa"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        ) : (

          <div className="performance-empty">
            <span>📊</span>
            <h3>No Activity Yet</h3>
            <p>
              Complete an interview, aptitude test or coding problem
              to see your performance here.
            </p>
          </div>

        )}

      </div>

      {/* Achievement Summary */}
      <div className="performance-chart-card">

        <h2>
          <Award size={22} /> Your Achievements
        </h2>

        <div className="achievement-grid">

          <div className="achievement-item">
            <span>🏆</span>
            <div>
              <p>Total Activities</p>
              <h2>{stats.totalActivities}</h2>
            </div>
          </div>

          <div className="achievement-item">
            <span>⭐</span>
            <div>
              <p>Best Aptitude Score</p>
              <h2>{stats.bestScore}%</h2>
            </div>
          </div>

          <div className="achievement-item">
            <span>🎯</span>
            <div>
              <p>Average Score</p>
              <h2>{stats.average}%</h2>
            </div>
          </div>

        </div>

      </div>

      {/* Motivation Section */}
      <div className="performance-tip">

        <FileText size={23} />

        <div>
          <h3>Keep Improving!</h3>

          <p>
            Practice regularly, complete mock interviews and solve coding
            challenges to improve your preparation.
          </p>
        </div>

      </div>

      <p className="performance-note">
        Your dashboard reads activity from browser LocalStorage.
        Your progress is stored in this browser.
      </p>

    </div>

  )
}

export default Performance
