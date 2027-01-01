import './index.css'
import 'react-toastify/dist/ReactToastify.css'
import { useState, useEffect } from 'react'
import { ToastContainer } from 'react-toastify'
import Navbar from './components/Navbar/Navbar'
import Hero from './pages/Hero/Hero'
import YouTubeVideos from './pages/Youtube/YouTubeVideos'
import AboutPage from './pages/About/AboutPage'
import Stats from './pages/Stats/Stats'
import WhyChooseUs from './pages/WhyChoseUs/WhyChooseUs'
import Achievers from './pages/Achievers/Achievers'
import Gallery from './pages/Gallery/Gallery'
import FAQ from './pages/Faq/FAQ'
import Contact from './pages/contact/Contact'
import Footer from './components/Footer/Footer'
import NcertSolutions from './pages/Resources/NcertSolutions'
import Assignments from './pages/Resources/Assignments'
import SamplePapers from './pages/Resources/SamplePapers'
import TestSeries from './pages/Resources/TestSeries'
import StudyNotes from './pages/Resources/StudyNotes'
import { AdminPortal } from './pages/Admin/AdminPortal'
import ScholarshipPopup from './components/Scholarship/ScholarshipPopup'
import ScholarshipRegister from './pages/Scholarship/ScholarshipRegister'
import ScholarshipClassSelect from './pages/Scholarship/ScholarshipClassSelect'
import ScholarshipTest from './pages/Scholarship/ScholarshipTest'
import PracticeRegister from './pages/Practice/PracticeRegister'
import PracticeSelect from './pages/Practice/PracticeSelect'
import PracticeTest from './pages/Practice/PracticeTest'
import { SELECTED_CLASS_KEY, SELECTED_PRACTICE_KEY } from './services/googleSheetService'
// Removed Lenis/GSAP to disable smooth-scrolling/scroll-trigger animations

function App() {
  // Always start on the Home page on every visit or refresh
  const [currentView, setCurrentView] = useState('home')
  const [selectedScholarshipClass, setSelectedScholarshipClass] = useState(() => {
    return sessionStorage.getItem(SELECTED_CLASS_KEY) || ''
  })
  const [selectedPractice, setSelectedPractice] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(SELECTED_PRACTICE_KEY) || 'null')
    } catch {
      return null
    }
  })

  // Prevent browser scroll restoration & clear any previously saved sub-page so every visit starts at the Hero section
  useEffect(() => {
    localStorage.removeItem('currentView')
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
  }, [])

  // Scroll to top whenever the active view changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [currentView])

  const isStandaloneView =
    currentView === 'admin' ||
    currentView.startsWith('scholarship-') ||
    currentView.startsWith('practice-')

  // Lenis/GSAP removed — no global smooth-scroll or scroll-trigger behavior

  return (
    <div className="app">
      {!isStandaloneView && (
        <Navbar onNavigate={(view) => setCurrentView(view)} currentView={currentView} />
      )}

      {currentView === 'home' && (
        <>
          <ScholarshipPopup
            onStartTest={() => setCurrentView('scholarship-register')}
            onStartPracticeTest={() => setCurrentView('practice-register')}
          />
          <Hero onNavigate={(view) => setCurrentView(view)} />
          <YouTubeVideos />
          <Stats />
          <Achievers />
          <WhyChooseUs onNavigate={(view) => setCurrentView(view)} />
          <Gallery />
          <FAQ />
          <Contact />
        </>
      )}

      {currentView === 'about' && (
        <AboutPage onBackToHome={() => setCurrentView('home')} />
      )}

      {currentView === 'study-notes' && (
        <StudyNotes onBackToHome={() => setCurrentView('home')} />
      )}

      {currentView === 'ncert-solutions' && (
        <NcertSolutions onBackToHome={() => setCurrentView('home')} />
      )}

      {currentView === 'assignments' && (
        <Assignments onBackToHome={() => setCurrentView('home')} />
      )}

      {currentView === 'sample-papers' && (
        <SamplePapers onBackToHome={() => setCurrentView('home')} />
      )}

      {currentView === 'test-series' && (
        <TestSeries onBackToHome={() => setCurrentView('home')} />
      )}

      {currentView === 'admin' && (
        <AdminPortal onBackToHome={() => setCurrentView('home')} />
      )}

      {currentView === 'scholarship-register' && (
        <ScholarshipRegister
          onBackToHome={() => setCurrentView('home')}
          onRegistered={() => setCurrentView('scholarship-class')}
        />
      )}

      {currentView === 'scholarship-class' && (
        <ScholarshipClassSelect
          onBackToRegister={() => setCurrentView('home')}
          onStartExam={(classId) => {
            setSelectedScholarshipClass(classId)
            setCurrentView('scholarship-test')
          }}
        />
      )}

      {currentView === 'scholarship-test' && (
        <ScholarshipTest
          selectedClassId={selectedScholarshipClass}
          onBackToHome={() => setCurrentView('home')}
          onBackToRegister={() => setCurrentView('scholarship-register')}
        />
      )}

      {currentView === 'practice-register' && (
        <PracticeRegister
          onBackToHome={() => setCurrentView('home')}
          onRegistered={() => setCurrentView('practice-select')}
        />
      )}

      {currentView === 'practice-select' && (
        <PracticeSelect
          onBackToHome={() => setCurrentView('home')}
          onStartExam={(selection) => {
            setSelectedPractice(selection)
            setCurrentView('practice-test')
          }}
        />
      )}

      {currentView === 'practice-test' && (
        <PracticeTest
          selectedPractice={selectedPractice}
          onBackToHome={() => setCurrentView('home')}
          onBackToRegister={() => setCurrentView('practice-register')}
          onBackToSelect={() => setCurrentView('practice-select')}
        />
      )}

      {!isStandaloneView && (
        <Footer onNavigate={(view) => setCurrentView(view)} compact={currentView === 'home'} />
      )}

      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        style={{ zIndex: 9999 }}
      />
    </div>
  )
}

export default App
