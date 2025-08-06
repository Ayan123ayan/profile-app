import React from 'react';
import './App.css';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const skills = [
    'HTML5',
    'CSS3',
    'React.js',
    'JavaScript (ES6+)',
    'Git & GitHub',
    'Responsive Design',
  ];

  return (
    <div className="App">
      <Header name="Ayan Farooq" role="Frontend Developer" />
      <About
        bio="I'm Ayan Farooq, a Frontend Developer passionate about creating clean, responsive user interfaces. I enjoy learning new tech and solving real-world problems using web technologies."
      />
      <Skills skillsList={skills} />
      <Contact />
    </div>
  );
}
export default App;