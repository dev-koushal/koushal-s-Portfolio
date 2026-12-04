import { Analytics } from "@vercel/analytics/react"
import { Routes, Route } from 'react-router'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Footer from './components/Footer'
import Blog from './components/Blog'
import BlogPage from './Pages/BlogPage'

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Routes>
        {/* Home route */}
        <Route 
          path="/" 
          element={
            <>
            
              <main><Hero /><About /><Work /><Blog /></main>
              <Footer />
            </>
          } 
        />

        {/* Blog route */}
        <Route path="/koushal/blogs" element={<BlogPage />} />
      </Routes>
      <Analytics />
    </div>
  )
}

export default App
