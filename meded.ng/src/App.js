import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Resources from './pages/Resources';
import SelfAssessment from './pages/SelfAssessment';
import About from './pages/About';
import Contact from './pages/Contact';
import LessonAnatomy from './pages/LessonAnatomy';
import LessonCardiovascular from './pages/LessonCardiovascular';
import LessonRespiratory from './pages/LessonRespiratory';
import LessonInfectious from './pages/LessonInfectious';
import LessonChildHealth from './pages/LessonChildHealth';
import LessonPublicHealth from './pages/LessonPublicHealth';
import Footer from './components/Footer';
import NavigationBar from './components/NavigationBar';

function App() {
  return (
    <Router>
      <div style={{ position: 'relative', minHeight: '100vh' }}>
        <NavigationBar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/self-assessment" element={<SelfAssessment />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/lesson-anatomy" element={<LessonAnatomy />} />
          <Route path="/lesson-cardiovascular" element={<LessonCardiovascular />} />
          <Route path="/lesson-respiratory" element={<LessonRespiratory />} />
          <Route path="/lesson-infectious" element={<LessonInfectious />} />
          <Route path="/lesson-child-health" element={<LessonChildHealth />} />
          <Route path="/lesson-public-health" element={<LessonPublicHealth />} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;