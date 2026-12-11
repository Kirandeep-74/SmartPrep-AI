
import { useEffect, useState } from 'react'
import './App.css'

import MockInterview from './components/MockInterview'
import AptitudeTest from './components/AptitudeTest'
import TechnicalPrep from './components/TechnicalPrep'
import ResumeAnalyzer from './components/ResumeAnalyzer'
import CodingPractice from './components/CodingPractice'
import Performance from './components/Performance'

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts'

import {
  LayoutDashboard,
  Mic,
  BookOpen,
  Brain,
  FileText,
  Code,
  BarChart3,
  Sparkles,
  ArrowRight,
  Menu,
  X,
  Settings,
  ChevronRight,
  Search,
  Bell,
  ChevronDown,
  UserRound,
  LogOut
} from 'lucide-react'

function App() {
  const currentHour = new Date().getHours()

  const greeting =
    currentHour < 12
      ? 'Good Morning'
      : currentHour < 17
      ? 'Good Afternoon'
      : 'Good Evening'

  const [searchQuery, setSearchQuery] = useState('')
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  const [profileName, setProfileName] = useState(
    () => localStorage.getItem('profileName') || 'Student'
  )

  const [profileEmail, setProfileEmail] = useState(
    () => localStorage.getItem('profileEmail') || ''
  )

  const [isEditingProfile, setIsEditingProfile] = useState(false)

  const [showNotifications, setShowNotifications] = useState(false)

  const [notificationsEnabled, setNotificationsEnabled] = useState(
    () => localStorage.getItem('notificationsEnabled') !== 'false'
  )

  const [soundEnabled, setSoundEnabled] = useState(
    () => localStorage.getItem('soundEnabled') !== 'false'
  )

  const [notificationRead, setNotificationRead] = useState(
    () => localStorage.getItem('notificationRead') === 'true'
  )

  const [accountCreated] = useState(() => {
    let created = localStorage.getItem('accountCreated')

    if (!created) {
      created = new Date().toLocaleDateString()
      localStorage.setItem('accountCreated', created)
    }

    return created
  })



  const [serverStatus, setServerStatus] = useState('Checking...')
  const [activePage, setActivePage] = useState('Dashboard')
  const [activityRefresh, setActivityRefresh] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Fetch backend status
  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then(res => res.json())
      .then(data => setServerStatus(data.message))
      .catch(() => setServerStatus('Backend Offline'))
  }, [])
  useEffect(() => {
  const handleStorageChange = () => {
    setActivityRefresh(prev => prev + 1)
  }

  window.addEventListener('storage', handleStorageChange)

  return () => {
    window.removeEventListener('storage', handleStorageChange)
  }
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
  const maxActivity = Math.max(
  dashboardStats.interviews,
  dashboardStats.aptitude,
  dashboardStats.coding,
  1
)
  const totalSessions =
    dashboardStats.interviews +
    dashboardStats.aptitude +
    dashboardStats.coding

  const performanceInsight =
    dashboardStats.aptitude === 0
      ? 'Complete your first Aptitude Test to get a score-based insight.'
      : dashboardStats.average >= 70
      ? 'Great work! Your aptitude performance is strong. Keep practicing.'
      : 'Keep practicing aptitude questions to improve your accuracy.'

const recentActivity = (() => {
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

    const activities = [
      ...interviews.map(item => ({
        type: 'Mock Interview',
        date: item.date || item.createdAt || '',
        detail: 'Interview practice completed'
      })),

      ...aptitude.map(item => ({
        type: 'Aptitude Test',
        date: item.date || '',
        detail: `${item.score}/${item.totalQuestions} correct • ${item.percentage}%`
      })),

      ...coding.map(item => ({
        type: 'Coding Practice',
        date: item.date || item.createdAt || '',
        detail: 'Coding practice completed'
      }))
    ]

    return activities
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)

  } catch (error) {
    console.error('Recent activity error:', error)
    return []
  }
})()

{/* Performance Insights */}
<section className="insights-section">
  <div className="section-heading">
    <div>
      <h2>Performance Insights</h2>
      <p>Understand your preparation progress</p>
    </div>
  </div>

  <div className="insights-grid">
    <div className="insight-card">
      <span className="insight-label">TOTAL SESSIONS</span>
      <h2>{totalSessions}</h2>
      <p>Practice sessions completed</p>
    </div>

    <div className="insight-card">
      <span className="insight-label">APTITUDE AVERAGE</span>
      <h2>{dashboardStats.average}%</h2>
      <p>Average score across your tests</p>
    </div>

    <div className="insight-card suggestion-card">
      <span className="insight-label">AI PREPARATION TIP ✨</span>
      <p>{performanceInsight}</p>
    </div>
  </div>
</section>



  
const weeklyActivity = (() => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const activity = days.map(day => ({
    day,
    sessions: 0
  }))

  try {
    const histories = [
      JSON.parse(localStorage.getItem('interviewHistory') || '[]'),
      JSON.parse(localStorage.getItem('aptitudeHistory') || '[]'),
      JSON.parse(localStorage.getItem('codingHistory') || '[]')
    ]

    const today = new Date()

    histories.flat().forEach(item => {
      const dateValue =
        item.date || item.createdAt || item.timestamp

      if (!dateValue) return

      const date = new Date(dateValue)

      if (isNaN(date.getTime())) return

      const diff = Math.floor(
        (new Date(today.getFullYear(), today.getMonth(), today.getDate()) -
          new Date(date.getFullYear(), date.getMonth(), date.getDate())) /
          86400000
      )

      if (diff >= 0 && diff < 7) {
        activity[date.getDay()].sessions += 1
      }
    })
  } catch (error) {
    console.error('Error loading weekly activity:', error)
  }

  return activity
})()


  const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Mock Interview', icon: Mic },
  { name: 'Technical Prep', icon: BookOpen },
  { name: 'Aptitude Test', icon: Brain },
  { name: 'Resume Analyzer', icon: FileText },
  { name: 'Coding Practice', icon: Code },
  { name: 'Performance', icon: BarChart3 }
]

  const filteredModules = [
  {
    name: 'Mock Interview',
    page: 'Mock Interview'
  },
  {
    name: 'Technical Prep',
    page: 'Technical Prep'
  },
  {
    name: 'Aptitude Test',
    page: 'Aptitude Test'
  },
  {
    name: 'Resume Analyzer',
    page: 'Resume Analyzer'
  },
  {
    name: 'Coding Practice',
    page: 'Coding Practice'
  }
].filter(module =>
  module.name.toLowerCase().includes(searchQuery.toLowerCase())
)

  return (
    <div className="app">

      
      {/* Sidebar */}
      <aside className={`sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
      <button
        type="button"
        className="sidebar-close-btn"
        onClick={() => setMobileMenuOpen(false)}
      >
        <X size={24} />
      </button>

        {/* Brand */}
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Sparkles size={23} />
          </div>

          <div className="brand-text">
            <h2>SmartPrep AI</h2>
            <span>INTERVIEW PREPARATION</span>
          </div>
        </div>

        {/* Navigation */}
        <div className="sidebar-label">MENU</div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <a
              key={item.name}
              href="#"
              className={activePage === item.name ? 'active' : ''}
              onClick={e => {
                e.preventDefault()
                setActivePage(item.name)
                setMobileMenuOpen(false)
              }}
            >
              <item.icon size={19} strokeWidth={1.8} />
              <span>{item.name}</span>

              {activePage === item.name && (
                <ChevronRight size={16} className="nav-arrow" />
              )}
            </a>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="sidebar-bottom">

          <div className="sidebar-motivation">
            <Sparkles size={20} />
            <h4>Dream Big!</h4>
            <p>Prepare Better. Achieve More.</p>
          </div>

          
          <div className="profile">
            <div className="avatar">
              {(profileName.trim().charAt(0) || 'S').toUpperCase()}
            </div>

            <div className="profile-info">
              <strong>{profileName}</strong>
              <p>Free Account</p>
            </div>

            
            <button
              className="sidebar-settings-btn"
              title="Settings"
              onClick={() => setActivePage('Settings')}
            >
              <Settings size={18} />
            </button>

          </div>


        </div>

      </aside>
      {mobileMenuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}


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

        
        ) : activePage === 'Account' ? (

          <section className="account-page">
            <div className="section-heading">
              <div>
                <h2>My Account</h2>
                <p>View your account information</p>
              </div>
            </div>

            <div className="account-card">
              <div className="profile-page-avatar">
                {(profileName.trim().charAt(0) || 'S').toUpperCase()}
              </div>

              <h2>{profileName}</h2>
              <p>{profileEmail || 'Email not added'}</p>

              
              <div className="account-details">
                <div>
                  <strong>Account Type</strong>
                  <span>Free</span>
                </div>

                <div>
                  <strong>Account Status</strong>
                  <span>Active</span>
                </div>

                <div>
                  <strong>Member Since</strong>
                  <span>{accountCreated}</span>
                </div>

                <div>
                  <strong>Storage</strong>
                  <span>Browser LocalStorage</span>
                </div>
              </div>

            </div>
          </section>


        
        ) : activePage === 'Settings' ? (

          <section className="settings-page">
            <div className="section-heading">
              <div>
                <h2>Settings</h2>
                <p>Manage your application preferences</p>
              </div>
            </div>

            <div className="settings-card">
              <h3>Account Preferences</h3>
              <p>Profile Name: {profileName}</p>
              <p>Email: {profileEmail || 'Not added yet'}</p>
              <p>Account Type: Free</p>

            <div className="setting-option">
              <div>
                <strong>Notifications</strong>
                <p>Receive preparation reminders and updates.</p>
              </div>

              <input
                type="checkbox"
                checked={notificationsEnabled}
                onChange={(e) => {
                  const value = e.target.checked
                  setNotificationsEnabled(value)
                  localStorage.setItem('notificationsEnabled', value)
                }}
              />
            </div>

            <div className="setting-option">
              <div>
                <strong>Sound Effects</strong>
                <p>Enable or disable application sounds.</p>
              </div>

              <input
                type="checkbox"
                checked={soundEnabled}
                onChange={(e) => {
                  const value = e.target.checked
                  setSoundEnabled(value)
                  localStorage.setItem('soundEnabled', value)
                }}
              />
            </div>

            </div>
          </section>


        ) : activePage === 'Profile' ? (

          <section className="profile-page">
            <div className="section-heading">
              <div>
                <h2>My Profile</h2>
                <p>Manage your personal information</p>
              </div>
            </div>

            <div className="profile-page-card">
              <div className="profile-page-avatar">K</div>

              
            <h2>{profileName}</h2>
            <p>Free Account</p>

            <button
              className="edit-profile-btn"
              onClick={() => setIsEditingProfile(!isEditingProfile)}
            >
              {isEditingProfile ? 'Cancel Editing' : 'Edit Profile'}
            </button>

            {isEditingProfile && (
              <form
                className="edit-profile-form"
                onSubmit={(e) => {
                  e.preventDefault()

                  localStorage.setItem('profileName', profileName)
                  localStorage.setItem('profileEmail', profileEmail)

                  setIsEditingProfile(false)
                }}
              >
                <label>Full Name</label>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  required
                />

                <label>Email Address</label>
                <input
                  type="email"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  placeholder="Enter your email"
                />

                <button type="submit">Save Changes</button>
              </form>
            )}


              <div className="profile-details">
                <div>
                  <strong>Name</strong>
                  <span>{profileName}</span>
                </div>

                <div>
                  <strong>Email</strong>
                  <span>Not added yet</span>
                </div>

                <div>
                  <strong>Account Type</strong>
                  <span>Free</span>
                </div>
              </div>
            </div>

          </section>

        ) : activePage === 'Dashboard' ? (

          <>
            
          {/* Premium Dashboard Navbar */}
          
          <header className="top-navbar">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(prev => !prev)}
            >
              {mobileMenuOpen ? (
                <X size={26} color="#F7EFE8" />
              ) : (
                <Menu size={26} color="#F7EFE8" />
              )}
            </button>

            <div className="navbar-heading">
              <span className="navbar-greeting">WELCOME BACK 👋</span>
              <h1>Dashboard</h1>
              <p>Ready to prepare for your dream job?</p>
            </div>

            <div className="navbar-actions">

              {/* Search */}
              <div className="navbar-search">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search questions, topics..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Notifications */}
              <div className="navbar-menu-wrapper">
                <button
                  className="notification-btn"
                  onClick={() => setShowNotifications(!showNotifications)}
                  aria-label="Notifications"
                >
                  <Bell size={20} />
                  {!notificationRead && (
                    <span className="notification-dot"></span>
                  )}
                </button>

                {showNotifications && (
                  <div className="navbar-dropdown notification-dropdown">
                    <h4>Notifications</h4>
                    <p>You're all set! Start a practice session today.</p>

                    {!notificationRead ? (
                      <button
                        onClick={() => {
                          setNotificationRead(true)
                          localStorage.setItem('notificationRead', 'true')
                        }}
                      >
                        Mark as Read
                      </button>
                    ) : (
                      <span className="notification-read">
                        All caught up!
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Profile */}
              <div className="navbar-menu-wrapper">
                <button
                  className="navbar-profile"
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                >
                  <div className="navbar-avatar">
                    {(profileName.trim().charAt(0) || 'S').toUpperCase()}
                  </div>

                  <div className="navbar-user-info">
                    <strong>{profileName}</strong>
                    <span>Free Account</span>
                  </div>

                  <ChevronDown size={16} />
                </button>

                {showProfileMenu && (
                  <div className="navbar-dropdown profile-dropdown">
                    <button
                      onClick={() => {
                        setActivePage('Profile')
                        setShowProfileMenu(false)
                      }}
                    >
                      <UserRound size={16} /> Profile
                    </button>
                    <button
                      onClick={() => {
                        setActivePage('Account')
                        setShowProfileMenu(false)
                      }}
                    >
                      <UserRound size={16} /> Account
                    </button>

                    <button
                      onClick={() => {
                        const confirmLogout = window.confirm(
                          'Are you sure you want to logout?'
                        )

                        if (confirmLogout) {
                          setShowProfileMenu(false)
                          setActivePage('Dashboard')
                          setSearchQuery('')
                        }
                      }}
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>

            </div>
          </header>



            
            {/* Welcome Hero Section */}
            <section className="welcome dashboard-hero">

              <div className="hero-copy">
                <span className="hero-eyebrow">
                  <Sparkles size={15} />
                  YOUR CAREER JOURNEY STARTS HERE
                </span>

                <h1>
                  {greeting}, Ready to Crack Your Next Interview?
                </h1>

                <p>
                  Build confidence, sharpen your skills, and prepare
                  for your dream job with your AI-powered interview
                  preparation partner.
                </p>

                <div className="hero-actions">
                  <button
                    className="hero-primary-btn"
                    onClick={() => setActivePage('Mock Interview')}
                  >
                    Start Practicing
                    <ArrowRight size={18} />
                  </button>

                  <span className="hero-support-text">
                    ✨ Practice. Improve. Succeed.
                  </span>
                </div>
              </div>

              <div className="hero-visual">
                <div className="hero-circle"></div>

                <div className="hero-main-card">
                  <div className="hero-target">🎯</div>
                  <span className="hero-card-tag">YOUR NEXT GOAL</span>
                  <h3>Interview Ready!</h3>
                  <p>Your dream job is one step away.</p>

                  <div className="hero-progress">
                    <div className="hero-progress-fill"></div>
                  </div>

                  <span className="hero-progress-label">
                    Keep learning, keep growing!
                  </span>
                </div>

                <div className="hero-floating-card">
                  <Sparkles size={17} />
                  <span>AI-Powered Preparation</span>
                </div>
              </div>

            </section>

            
            {/* Practice Modules */}
            <section className="practice-section">
              <div className="section-heading">
                <div>
                  <h2>Explore Practice Modules</h2>
                  <p>Choose a module and improve your interview skills.</p>
                </div>
              </div>

              <div className="practice-grid">
                {filteredModules.map((module, index) => (
                  <div className="practice-card" key={module.page}>
                    <div className="practice-card-icon">
                      {index === 0 ? <Mic size={24} /> :
                      index === 1 ? <BookOpen size={24} /> :
                      index === 2 ? <Brain size={24} /> :
                      index === 3 ? <FileText size={24} /> :
                      <Code size={24} />}
                    </div>

                    <h3>{module.name}</h3>
                    <p>Improve your skills with AI-powered practice.</p>

                    <button
                      className="practice-card-btn"
                      onClick={() => setActivePage(module.page)}
                    >
                      Start Practice <ArrowRight size={16} />
                    </button>
                  </div>
                ))}
                
                {filteredModules.length === 0 && (
                  <p className="no-results">
                    No practice modules found. Try another search.
                  </p>
                )}
              </div>
            </section>

            {/* Backend Status */}
            <div className="server-status">
              <span className="status-dot"></span>
              Backend Status: {serverStatus}
            </div>

            
            {/* Dashboard Statistics */}
            <section className="dashboard-stats">

              <div className="stat-card">
                <div className="stat-card-top">
                  <div className="stat-icon interview-icon">
                    <Mic size={21} />
                  </div>
                  <span className="stat-label">MOCK INTERVIEWS</span>
                </div>

                <h2>{dashboardStats.interviews}</h2>
                <p>Total practice sessions</p>
                <div className="stat-bottom">
                  <span>Keep improving</span>
                  <ArrowRight size={16} />
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-card-top">
                  <div className="stat-icon aptitude-icon">
                    <Brain size={21} />
                  </div>
                  <span className="stat-label">APTITUDE TESTS</span>
                </div>

                <h2>{dashboardStats.aptitude}</h2>
                <p>Tests completed</p>
                <div className="stat-bottom">
                  <span>Build accuracy</span>
                  <ArrowRight size={16} />
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-card-top">
                  <div className="stat-icon coding-icon">
                    <Code size={21} />
                  </div>
                  <span className="stat-label">CODING PRACTICE</span>
                </div>

                <h2>{dashboardStats.coding}</h2>
                <p>Coding challenges completed</p>
                <div className="stat-bottom">
                  <span>Master problem solving</span>
                  <ArrowRight size={16} />
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-card-top">
                  <div className="stat-icon score-icon">
                    <BarChart3 size={21} />
                  </div>
                  <span className="stat-label">APTITUDE AVERAGE</span>
                </div>

                <h2>{dashboardStats.average}%</h2>
                <p>Your average test score</p>
                <div className="stat-bottom">
                  <span>Track your growth</span>
                  <ArrowRight size={16} />
                </div>
              </div>

            </section>

            {/* Recent Activity */}
            <section className="recent-activity-section">
              <div className="section-heading">
                <div>
                  <h2>Recent Activity</h2>
                  <p>Your latest preparation sessions</p>
                </div>
              </div>

              <div className="recent-activity-card">
                {recentActivity.length > 0 ? (
                  recentActivity.map((item, index) => (
                    <div className="activity-row" key={index}>
                      <div className="activity-icon">
                        {item.type === 'Aptitude Test' ? <Brain size={20} /> :
                        item.type === 'Coding Practice' ? <Code size={20} /> :
                        <Mic size={20} />}
                      </div>

                      <div className="activity-details">
                        <strong>{item.type}</strong>
                        <span>{item.detail}</span>
                      </div>

                      <span className="activity-date">{item.date}</span>
                    </div>
                  ))
                ) : (
                  <p className="empty-activity">
                    No practice activity yet. Start your first session!
                  </p>
                )}
              </div>
            </section>



            {/* Progress Overview */}
            <section className="progress-overview">

              <div className="section-heading">
                <div>
                  <span className="section-eyebrow">YOUR PERFORMANCE</span>
                  <h2>Progress Overview</h2>
                  <p>Keep track of your preparation journey.</p>
                </div>
              </div>

              <div className="progress-layout">

                {/* Weekly Activity Chart */}
                <div className="progress-panel activity-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Weekly Activity</h3>
                      <p>Your practice sessions this week</p>
                    </div>
                    <span className="panel-icon">
                      <BarChart3 size={19} />
                    </span>
                  </div>

                  <div className="activity-chart">
                    <ResponsiveContainer width="100%" height={230}>
                      <BarChart data={weeklyActivity}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0e5df" />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} />
                        <YAxis allowDecimals={false} axisLine={false} tickLine={false} />
                        <Tooltip />
                        <Bar
                          dataKey="sessions"
                          fill="#9E4963"
                          radius={[7, 7, 0, 0]}
                          barSize={25}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Preparation Summary */}
                <div className="progress-panel summary-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Preparation Summary</h3>
                      <p>Your overall learning activity</p>
                    </div>
                    <span className="panel-icon">
                      <Sparkles size={19} />
                    </span>
                  </div>

                  <div className="summary-item">
                    <div className="summary-item-info">
                      <span>Mock Interviews</span>
                      <strong>{dashboardStats.interviews}</strong>
                    </div>
                    <div className="summary-track">
                      <div
                        className="summary-fill interview-fill"
                        style={{
                          width: `${(dashboardStats.interviews / maxActivity) * 100}%`
                        }}
                      ></div>
                    </div>
                  </div>

                  <div className="summary-item">
                    <div className="summary-item-info">
                      <span>Aptitude Tests</span>
                      <strong>{dashboardStats.aptitude}</strong>
                    </div>
                    <div className="summary-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${(dashboardStats.aptitude / maxActivity) * 100}%`
                        }}
                      />
                    </div>
                  </div>

                  <div className="summary-item">
                    <div className="summary-item-info">
                      <span>Coding Challenges</span>
                      <strong>{dashboardStats.coding}</strong>
                    </div>
                    <div className="summary-track">
                      <div
                          className="progress-fill"
                          style={{
                            width: `${(dashboardStats.coding / maxActivity) * 100}%`
                          }}
                       />
                    </div>
                  </div>

                  <div className="summary-note">
                    ✨ Consistency is the key to success!
                  </div>
                </div>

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
