import Header from './components/Header'
import Home from './pages/Hero'
import About from './pages/About'
import Contact from './pages/Contact'
import Projects from './pages/Projects'
import { Routes, Route } from 'react-router-dom'
import Footer from './components/Footer'
import Background from './components/Background'
import Journey from './pages/Journey'
import EcommerceDetail from './pages/Ecommercedetail'
import TaskFlowDetails from './pages/TaskFlowDetails'
import SolveraDetail from "./pages/SolveraDetail";
import SmoothScroll from '/src/components/SmoothScroll'
import PageTransition from '/src/components/PageTransition'

function App() {
  return (
    <SmoothScroll>
      <div style={{ position: "relative", minHeight: "100vh" }}>

        {/* Fixed behind everything — persists across all page navigations */}
        <Background />

        {/* All page content sits above the background */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <Header />
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/projects" element={<Projects />} />
              <Route path='/journey' element={<Journey />}/>
              <Route path='/e-commerce' element={<EcommerceDetail/>}/>
              <Route path="/taskflow" element={<TaskFlowDetails />} />
              <Route path="/solvera" element={<SolveraDetail />} />
            </Routes>
          </PageTransition>
          <Footer />
        </div>

      </div>
    </SmoothScroll>
  )
}

export default App