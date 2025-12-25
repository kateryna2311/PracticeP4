import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Hero from './components/hero/Hero';
import Menu from './components/sections/menu/Menu';
import Flavors from './components/sections/flavors/Flavors';
import AboutUs from './components/sections/aboutus/AboutUs';
import Footer from './components/footer/Footer';
import Navigation from './components/navigation/Navigation';
import ScrollToHashElement from './components/ScrollToHashElement';


function Layout({ children }) {
  return (
    <>
      <Navigation /> 
      {children}     
      <Footer />
    </>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <main>
        <div className="bg-img-secondary">
          <div className="foreground-secondary">
            <Menu /> 
            <Flavors />
          </div> 
        </div> 
      </main> 
    </>
  );
}

function AboutUsPage() {
    return (
        <main>
            <div className="bg-img-secondary">
                <div className="foreground-secondary">
                    <AboutUs />
                </div>
            </div>
        </main>
    );
}


function App() {
  return (
    <Router>
      <ScrollToHashElement /> 
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/aboutus" element={<Layout><AboutUsPage /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;

/*
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App

*/