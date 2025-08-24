import React, { useState, useEffect, useRef } from 'react';
import { CSSTransition } from 'react-transition-group';

// Custom hook to detect when an element is on screen
const useOnScreen = (ref, rootMargin = '0px') => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Update our state when observer callback fires
        setIntersecting(entry.isIntersecting);
      },
      {
        rootMargin,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    // Clean up the observer on unmount
    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, rootMargin]);

  return isIntersecting;
};

// Data for the portfolio
const portfolioData = {
  name: 'Veluvolu Prudhvi Krishna',
  tagline: 'Undergraduate student with hands-on experience in AI/ML model development and web application design.',
  skills: [
    { category: 'Languages & Databases', items: ['Python', 'SQL', 'MongoDB'] },
    { category: 'AI/ML', items: ['Scikit-Learn', 'TensorFlow', 'OpenAI API', 'Data Preprocessing', 'Model Deployment'] },
    { category: 'Web Development', items: ['React.js', 'Node.js', 'Express.js', 'HTML', 'CSS', 'Tailwind CSS', 'JWT', 'REST APIs', 'Flask'] },
    { category: 'Tools & Platforms', items: ['GitHub', 'IBM SkillsBuild', 'NPTEL', 'VS Code'] }
  ],
  projects: [
    {
      title: 'Topic Teller AI Topic Information Generator',
      description: 'Developed a Python HTML/CSS application used by 50+ students for automated topic summaries. Implemented PDF export, dark/light mode toggle, and a responsive UI, improving content accessibility by 35%.',
    },
    {
      title: 'Employee Salary Prediction using SVM Model',
      description: 'Built an SVM model achieving 92% prediction accuracy on real-world salary datasets. Preprocessed data (10k+ records), handled missing values, and applied feature scaling. Deployed the model on a Flask web interface enabling 100+ interactive user predictions.',
    },
  ],
  contact: {
    phone: '+91 6300788950',
    email: 'email@example.com', // Replace with actual email
    linkedin: 'linkedin.com/in/prudhvi', // Replace with actual LinkedIn profile
    github: 'github.com/prudhvi' // Replace with actual GitHub profile
  }
};

const ColorPalette = {
  dark: {
    background: '#0a0a0a',
    primary: '#18181b',
    text: '#f4f4f5',
    accent: '#3b82f6',
    softAccent: '#60a5fa',
    muted: '#a1a1aa'
  },
  light: {
    background: '#f4f4f5',
    primary: '#fafafa',
    text: '#18181b',
    accent: '#3b82f6',
    softAccent: '#2563eb',
    muted: '#525252'
  }
};

const Header = ({ theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 ${scrolled ? 'bg-opacity-80' : 'bg-opacity-100'}`} style={{ backgroundColor: ColorPalette[theme].primary }}>
      <div className={`container mx-auto flex justify-between items-center py-4 px-6 md:px-12 rounded-b-xl backdrop-blur-sm shadow-md`}>
        <div className={`text-2xl font-bold font-inter`} style={{ color: ColorPalette[theme].accent }}>{portfolioData.name.split(' ')[0]}</div>
        <nav className="hidden md:flex space-x-6">
          {['About', 'Skills', 'Projects', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className={`text-lg font-medium hover:underline`} style={{ color: ColorPalette[theme].text }}>
              {item}
            </a>
          ))}
        </nav>
        <button
          onClick={toggleTheme}
          className={`p-2 rounded-full transition-colors duration-300`}
          style={{
            backgroundColor: ColorPalette[theme].primary,
            color: ColorPalette[theme].text,
            boxShadow: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)`
          }}
        >
          {theme === 'light' ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 12c0 5.385 4.365 9.75 9.75 9.75c1.33 0 2.597-.266 3.752-.748z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-6.364-.386l1.591-1.591M3 12H5.25m-.386-6.364l1.591 1.591M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
};

const Hero = ({ theme }) => {
  const h1Ref = useRef(null);
  const pRef = useRef(null);
  const divRef = useRef(null);

  return (
    <section id="hero" className={`h-screen flex items-center justify-center`} style={{ backgroundColor: ColorPalette[theme].background }}>
      <div className="container mx-auto text-center px-6 md:px-12">
        <CSSTransition in={true} appear={true} timeout={1000} classNames="fade" nodeRef={h1Ref}>
          <h1 ref={h1Ref} className={`text-4xl sm:text-5xl md:text-6xl font-bold font-inter mb-4`} style={{ color: ColorPalette[theme].text }}>
            {portfolioData.name}
          </h1>
        </CSSTransition>
        <CSSTransition in={true} appear={true} timeout={1500} classNames="fade-up" nodeRef={pRef}>
          <p ref={pRef} className={`text-lg sm:text-xl md:text-2xl font-light max-w-2xl mx-auto`} style={{ color: ColorPalette[theme].muted }}>
            {portfolioData.tagline}
          </p>
        </CSSTransition>
        <CSSTransition in={true} appear={true} timeout={2000} classNames="fade-in" nodeRef={divRef}>
          <div ref={divRef} className="mt-8 space-x-4">
            <a href="#projects" className={`px-6 py-3 rounded-lg font-medium transition-transform transform hover:scale-105`} style={{ backgroundColor: ColorPalette[theme].accent, color: ColorPalette.dark.text }}>
              View Projects
            </a>
            <a href="#contact" className={`px-6 py-3 rounded-lg font-medium transition-transform transform hover:scale-105`} style={{ borderColor: ColorPalette[theme].muted, borderWidth: '2px', color: ColorPalette[theme].text }}>
              Contact Me
            </a>
          </div>
        </CSSTransition>
      </div>
    </section>
  );
};

const About = ({ theme }) => {
  const ref = useRef();
  const isVisible = useOnScreen(ref);

  return (
    <section id="about" className={`py-20`} style={{ backgroundColor: ColorPalette[theme].primary }}>
      <div className={`container mx-auto px-6 md:px-12 transition-opacity duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} ref={ref}>
        <h2 className={`text-3xl font-bold mb-8 text-center`} style={{ color: ColorPalette[theme].accent }}>About Me</h2>
        <div className={`p-6 rounded-lg shadow-lg`} style={{ backgroundColor: ColorPalette[theme].background }}>
          <p className={`text-lg leading-relaxed`} style={{ color: ColorPalette[theme].text }}>
            As an undergraduate student with hands-on experience in AI/ML model development and web application design, I have built applications impacting over 200 users. My passion lies in integrating front-end, back-end, and AI systems to create data-driven, real-world solutions. I have successfully deployed ML models with up to 92% accuracy and created responsive web interfaces that improved user experience by 40%.
          </p>
        </div>
      </div>
    </section>
  );
};

const Skills = ({ theme }) => {
  const ref = useRef();
  const isVisible = useOnScreen(ref);

  return (
    <section id="skills" className={`py-20`} style={{ backgroundColor: ColorPalette[theme].background }}>
      <div className={`container mx-auto px-6 md:px-12 transition-opacity duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} ref={ref}>
        <h2 className={`text-3xl font-bold mb-8 text-center`} style={{ color: ColorPalette[theme].accent }}>Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {portfolioData.skills.map((skill, index) => (
            <div key={index} className={`p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105`} style={{ backgroundColor: ColorPalette[theme].primary }}>
              <h3 className={`text-xl font-semibold mb-4`} style={{ color: ColorPalette[theme].softAccent }}>{skill.category}</h3>
              <ul className="list-disc pl-5 space-y-2">
                {skill.items.map((item, i) => (
                  <li key={i} className={`text-md`} style={{ color: ColorPalette[theme].text }}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = ({ theme }) => {
  const ref = useRef();
  const isVisible = useOnScreen(ref);

  return (
    <section id="projects" className={`py-20`} style={{ backgroundColor: ColorPalette[theme].primary }}>
      <div className={`container mx-auto px-6 md:px-12 transition-opacity duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} ref={ref}>
        <h2 className={`text-3xl font-bold mb-8 text-center`} style={{ color: ColorPalette[theme].accent }}>Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioData.projects.map((project, index) => (
            <div key={index} className={`p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105`} style={{ backgroundColor: ColorPalette[theme].background }}>
              <h3 className={`text-2xl font-semibold mb-2`} style={{ color: ColorPalette[theme].softAccent }}>{project.title}</h3>
              <p className={`text-md`} style={{ color: ColorPalette[theme].text }}>{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = ({ theme }) => {
  const ref = useRef();
  const isVisible = useOnScreen(ref);
  return (
    <section id="contact" className={`py-20`} style={{ backgroundColor: ColorPalette[theme].background }}>
      <div className={`container mx-auto px-6 md:px-12 transition-opacity duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} ref={ref}>
        <h2 className={`text-3xl font-bold mb-8 text-center`} style={{ color: ColorPalette[theme].accent }}>Get in Touch</h2>
        <div className={`p-6 rounded-lg shadow-lg max-w-2xl mx-auto`} style={{ backgroundColor: ColorPalette[theme].primary }}>
          <p className={`text-lg mb-4 text-center`} style={{ color: ColorPalette[theme].text }}>I'm always open to new opportunities and collaborations. Feel free to reach out!</p>
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center space-x-2">
              <span style={{ color: ColorPalette[theme].softAccent }}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75l10.5 6 10.5-6m-21 6v10.5a2.25 2.25 0 002.25 2.25h16.5a2.25 2.25 0 002.25-2.25V6.75m-21 0a2.25 2.25 0 012.25-2.25h16.5a2.25 2.25 0 012.25 2.25m-21 0h16.5m-21 0a2.25 2.25 0 012.25-2.25h16.5a2.25 2.25 0 012.25 2.25m-21 0v10.5a2.25 2.25 0 002.25 2.25h16.5a2.25 2.25 0 002.25-2.25V6.75" />
                </svg>
              </span>
              <a href={`mailto:${portfolioData.contact.email}`} className={`text-lg hover:underline`} style={{ color: ColorPalette[theme].text }}>{portfolioData.contact.email}</a>
            </div>
            <div className="flex items-center space-x-2">
              <span style={{ color: ColorPalette[theme].softAccent }}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75l10.5 6 10.5-6m-21 6v10.5a2.25 2.25 0 002.25 2.25h16.5a2.25 2.25 0 002.25-2.25V6.75m-21 0a2.25 2.25 0 012.25-2.25h16.5a2.25 2.25 0 012.25 2.25m-21 0h16.5m-21 0a2.25 2.25 0 012.25-2.25h16.5a2.25 2.25 0 012.25 2.25m-21 0v10.5a2.25 2.25 0 002.25 2.25h16.5a2.25 2.25 0 002.25-2.25V6.75" />
                </svg>
              </span>
              <span className={`text-lg`} style={{ color: ColorPalette[theme].text }}>{portfolioData.contact.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ theme }) => (
  <footer className={`py-6 text-center`} style={{ backgroundColor: ColorPalette[theme].primary }}>
    <p className={`text-sm`} style={{ color: ColorPalette[theme].muted }}>
      &copy; {new Date().getFullYear()} Veluvolu Prudhvi Krishna. All rights reserved.
    </p>
  </footer>
);

const App = () => {
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    // Add Inter font
    const link = document.createElement('link');
    link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  return (
    <div className={`font-inter transition-colors duration-500`} style={{ backgroundColor: ColorPalette[theme].background }}>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero theme={theme} />
        <About theme={theme} />
        <Skills theme={theme} />
        <Projects theme={theme} />
        <Contact theme={theme} />
      </main>
      <Footer theme={theme} />
    </div>
  );
};

export default App;
