import React from 'react'
import { Header, Footer } from './components/layout'
import { 
  HeroSection, 
  ServicesSection, 
  ChatbotSection, 
  DifferentialsSection, 
  BlogSection, 
  ContactSection 
} from './components/sections'
import { ThemeProvider, TypebotWidget } from './components/ui'

function App() {
  return (
    <ThemeProvider>
      <div className="App min-h-screen bg-white dark:bg-dark-950 transition-colors duration-300">
        <Header />
        
        <main className="relative">
          <HeroSection />
          
          <ServicesSection />
          
          <ChatbotSection />
          
          <DifferentialsSection />
          
          <BlogSection />
          
          <ContactSection />
        </main>
        
        <Footer />
        
        <TypebotWidget />
      </div>
    </ThemeProvider>
  )
}

export default App