import React, { useState, useEffect } from 'react';
import { 
  FaUser, FaCode, FaEnvelope, FaPhone, FaMapMarkerAlt, 
  FaGithub, FaTelegram, FaInstagram, FaBars, FaTimes,
  FaReact, FaJs, FaHtml5, FaCss3, FaNode, FaSun, FaMoon,
  FaDatabase, FaProjectDiagram, FaServer
} from 'react-icons/fa';
import { MdTranslate } from 'react-icons/md';
import './App.css';

// Language texts
const texts = {
  uz: {
    nav: {
      home: "Bosh Sahifa",
      about: "Men haqimda",
      skills: "Ko'nikmalar",
      projects: "Loyihalar",
      contact: "Aloqa"
    },
    hero: {
      hi: "Salom, men",
      developer: "Full Stack Dasturchi",
      description: "16 yoshli, Xivadan bo'lgan, zamonaviy web yechimlar yaratishga qiziquvchi dasturchiman.",
      cta: "Bog'lanish"
    },
    about: {
      title: "Men haqimda",
      subtitle: "Dasturchi & Texnologiya Ishtirokchisi",
      description1: "Men Xamrayev Ibodulla, 16 yoshda, O'zbekistonning qadimiy shahri Xivalik dasturchiman. Zamonaviy web ilovalar yaratishga va yangi texnologiyalarni o'rganishga qiziquvchi yoshman.",
      description2: "Dasturlashga yoshligimdan qiziqib boshlaganman. Murakkab muammolarni hal qilish va g'oyalarni funksional, chiroyli ilovalarga aylantirishni yaxshi ko'raman.",
      details: {
        age: "Yosh",
        location: "Manzil",
        occupation: "Kasb",
        interests: "Qiziqishlar"
      },
      values: {
        passion: "Ishga sadoqat",
        learning: "Doimiy o'rganish",
        quality: "Yuqori sifat",
        creativity: "Ijodkorlik"
      }
    },
    skills: {
      title: "Mening Ko'nikmalarim",
      description: "Full-stack dasturchi sifatida men front-enddan back-endgacha to'liq web ilovalarni yaratish imkonini beruvchi turli texnologiyalarda tajribaga egaman.",
      react: "React va uning ekotizimi bilan zamonaviy front-end dasturlash",
      js: "ES6+, rivojlangan JavaScript kontseptsiyalari va naqshlari",
      html: "Semantik markup va zamonaviy HTML imkoniyatlari",
      css: "Responsive dizayn, Flexbox, Grid va animatsiyalar",
      node: "Server tomoni JavaScript va back-end dasturlash",
      fullstack: "End-to-end web ilovalarni ishlab chiqish"
    },
    projects: {
      title: "Mening Loyihalarim",
      project1: {
        title: "E-ticaret Platformasi",
        description: "To'liq funksional onlayn do'kon React va Node.js bilan"
      },
      project2: {
        title: "Vaqt Boshqaruv Ilovasi",
        description: "Produktivlikni oshirish uchun vazifalarni boshqarish ilovasi"
      },
      project3: {
        title: "Ob-havo Ilovasi",
        description: "Real vaqt ob-havo ma'lumotlari bilan ilova"
      }
    },
    contact: {
      title: "Bog'lanish",
      subtitle: "Aloqa ma'lumotlari",
      description: "Hamkorlik yoki oddiy salomlashish uchun menga murojaat qiling!",
      form: {
        name: "Ismingiz",
        email: "Email manzilingiz",
        message: "Xabaringiz",
        send: "Xabarni yuborish"
      },
      social: "Ijtimoiy tarmoqlar"
    },
    footer: {
      rights: "Barcha huquqlar himoyalangan.",
      made: "Sevgi bilan ishlangan"
    }
  },
  ru: {
    nav: {
      home: "Главная",
      about: "Обо мне",
      skills: "Навыки",
      projects: "Проекты",
      contact: "Контакты"
    },
    hero: {
      hi: "Привет, я",
      developer: "Full Stack Разработчик",
      description: "16-летний разработчик из Хивы, Узбекистан, создающий современные веб-решения с использованием передовых технологий.",
      cta: "Связаться"
    },
    about: {
      title: "Обо мне",
      subtitle: "Разработчик & Технологический энтузиаст",
      description1: "Я Хамраев Ибодулла, 16-летний разработчик из древнего города Хива, Узбекистан. Я увлечен созданием современных веб-приложений и изучением новых технологий.",
      description2: "Мое путешествие в программировании началось в молодом возрасте, и с тех пор я развиваю свои навыки. Мне нравится решать сложные проблемы и превращать идеи в функциональные, красивые приложения.",
      details: {
        age: "Возраст",
        location: "Местоположение",
        occupation: "Профессия",
        interests: "Интересы"
      },
      values: {
        passion: "Страсть к работе",
        learning: "Постоянное обучение",
        quality: "Высокое качество",
        creativity: "Креативность"
      }
    },
    skills: {
      title: "Мои Навыки",
      description: "Как full-stack разработчик, я приобрел опыт работы с различными технологиями, которые позволяют мне создавать полноценные веб-приложения от фронтенда до бэкенда.",
      react: "Современная фронтенд разработка с React и экосистемой",
      js: "ES6+, продвинутые концепции и паттерны JavaScript",
      html: "Семантическая разметка и современные возможности HTML",
      css: "Адаптивный дизайн, Flexbox, Grid и анимации",
      node: "Серверный JavaScript и бэкенд разработка",
      fullstack: "End-to-end разработка веб-приложений"
    },
    projects: {
      title: "Мои Проекты",
      project1: {
        title: "E-commerce Платформа",
        description: "Полнофункциональный онлайн-магазин на React и Node.js"
      },
      project2: {
        title: "Приложение Управления Временем",
        description: "Приложение для управления задачами для повышения производительности"
      },
      project3: {
        title: "Погодное Приложение",
        description: "Приложение с данными о погоде в реальном времени"
      }
    },
    contact: {
      title: "Контакты",
      subtitle: "Контактная информация",
      description: "Свяжитесь со мной для сотрудничества или просто поздоровайтесь!",
      form: {
        name: "Ваше имя",
        email: "Ваш email",
        message: "Ваше сообщение",
        send: "Отправить сообщение"
      },
      social: "Социальные сети"
    },
    footer: {
      rights: "Все права защищены.",
      made: "Сделано с любовью"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact"
    },
    hero: {
      hi: "Hi, I'm",
      developer: "Full Stack Developer",
      description: "16-year-old passionate developer from Khiva, Uzbekistan creating modern web solutions with cutting-edge technologies.",
      cta: "Get In Touch"
    },
    about: {
      title: "About Me",
      subtitle: "Developer & Tech Enthusiast",
      description1: "I'm Xamrayev Ibodulla, a 16-year-old developer from the historic city of Khiva, Uzbekistan. I'm passionate about creating modern web applications and learning new technologies.",
      description2: "My journey in programming started at a young age, and I've been developing my skills ever since. I enjoy solving complex problems and turning ideas into functional, beautiful applications.",
      details: {
        age: "Age",
        location: "Location",
        occupation: "Occupation",
        interests: "Interests"
      },
      values: {
        passion: "Passion for Work",
        learning: "Continuous Learning",
        quality: "High Quality",
        creativity: "Creativity"
      }
    },
    skills: {
      title: "My Skills",
      description: "As a full-stack developer, I've developed proficiency in various technologies that allow me to build complete web applications from front-end to back-end.",
      react: "Modern front-end development with React and ecosystem",
      js: "ES6+, advanced JavaScript concepts and patterns",
      html: "Semantic markup and modern HTML features",
      css: "Responsive design, Flexbox, Grid, and animations",
      node: "Server-side JavaScript and back-end development",
      fullstack: "End-to-end web application development"
    },
    projects: {
      title: "My Projects",
      project1: {
        title: "E-commerce Platform",
        description: "Full-featured online store with React and Node.js"
      },
      project2: {
        title: "Time Management App",
        description: "Task management application for productivity boost"
      },
      project3: {
        title: "Weather Application",
        description: "App with real-time weather data"
      }
    },
    contact: {
      title: "Contact",
      subtitle: "Contact Information",
      description: "Feel free to reach out for collaborations or just to say hello!",
      form: {
        name: "Your Name",
        email: "Your Email",
        message: "Your Message",
        send: "Send Message"
      },
      social: "Social Media"
    },
    footer: {
      rights: "All rights reserved.",
      made: "Made with love"
    }
  }
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('uz');
  const [activeProject, setActiveProject] = useState(0);

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    const savedLanguage = localStorage.getItem('language');
    
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.body.classList.add('dark-theme');
    }
    
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  };

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = texts[language];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(language === 'uz' 
      ? 'Xabar yuborildi! Tez orada siz bilan bog\'lanaman.' 
      : language === 'ru' 
      ? 'Сообщение отправлено! Я свяжусь с вами в ближайшее время.'
      : 'Message sent! I will contact you soon.');
  };

  return (
    <div className={`App ${darkMode ? 'dark-mode' : ''}`}>
      {/* Animated Background */}
      <div className="background-animation">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
        <div className="circle circle-4"></div>
        <div className="hexagon hexagon-1"></div>
        <div className="hexagon hexagon-2"></div>
        <div className="pattern pattern-1"></div>
      </div>

      {/* Header with Navigation */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <span className="logo-icon"><FaCode /></span>
              <span className="logo-text">Ibodulla</span>
            </div>
            
            <nav className={`nav ${menuOpen ? 'active' : ''}`}>
              <ul className="nav-list">
                <li className="nav-item"><a href="#home" onClick={() => setMenuOpen(false)}>{t.nav.home}</a></li>
                <li className="nav-item"><a href="#about" onClick={() => setMenuOpen(false)}>{t.nav.about}</a></li>
                <li className="nav-item"><a href="#skills" onClick={() => setMenuOpen(false)}>{t.nav.skills}</a></li>
                <li className="nav-item"><a href="#projects" onClick={() => setMenuOpen(false)}>{t.nav.projects}</a></li>
                <li className="nav-item"><a href="#contact" onClick={() => setMenuOpen(false)}>{t.nav.contact}</a></li>
              </ul>
            </nav>
            
            <div className="header-controls">
              <div className="language-selector">
                <button 
                  className={`lang-btn ${language === 'uz' ? 'active' : ''}`}
                  onClick={() => changeLanguage('uz')}
                >
                  UZB
                </button>
                <button 
                  className={`lang-btn ${language === 'ru' ? 'active' : ''}`}
                  onClick={() => changeLanguage('ru')}
                >
                  RUS
                </button>
                <button 
                  className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                  onClick={() => changeLanguage('en')}
                >
                  ENG
                </button>
              </div>
              
              <button className="theme-toggle" onClick={toggleDarkMode}>
                {darkMode ? <FaSun /> : <FaMoon />}
              </button>
              
              <div className="mobile-toggle" onClick={toggleMenu}>
                {menuOpen ? <FaTimes /> : <FaBars />}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <div className="hero-badge">
                <span>👋 {t.hero.hi}</span>
              </div>
              <h1 className="hero-title">
                <span className="highlight">Xamrayev</span> Ibodulla
              </h1>
              <h2 className="hero-subtitle">
                <FaCode className="icon-spin" /> {t.hero.developer}
              </h2>
              <p className="hero-description">
                {t.hero.description}
              </p>
              <div className="hero-cta">
                <a href="#contact" className="btn btn-primary">
                  {t.hero.cta} <span className="arrow">→</span>
                </a>
                <a href="#projects" className="btn btn-secondary">
                  {t.nav.projects}
                </a>
              </div>
              
              <div className="hero-stats">
                <div className="stat">
                  <div className="stat-number">16</div>
                  <div className="stat-label">{t.about.details.age}</div>
                </div>
                <div className="stat">
                  <div className="stat-number">10+</div>
                  <div className="stat-label">{language === 'uz' ? 'Loyihalar' : language === 'ru' ? 'Проекты' : 'Projects'}</div>
                </div>
                <div className="stat">
                  <div className="stat-number">6</div>
                  <div className="stat-label">{language === 'uz' ? 'Texnologiyalar' : language === 'ru' ? 'Технологии' : 'Technologies'}</div>
                </div>
              </div>
            </div>
            <div className="hero-image">
              <div className="image-container">
                <div className="main-image">
                  <div className="image-placeholder">
                    <div className="code-bg">
                      <pre>{`const developer = {\n  name: "Ibodulla",\n  age: 16,\n  location: "Khiva",\n  skills: ["React", "JS", "Node.js"]\n};`}</pre>
                    </div>
                    <div className="profile-overlay">
                      <FaUser className="user-icon" />
                    </div>
                  </div>
                </div>
                <div className="image-decoration">
                  <div className="decoration-item item-1">
                    <FaReact />
                  </div>
                  <div className="decoration-item item-2">
                    <FaJs />
                  </div>
                  <div className="decoration-item item-3">
                    <FaNode />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t.about.title}</h2>
            <p className="section-subtitle">{t.about.subtitle}</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <div className="about-description">
                <p>{t.about.description1}</p>
                <p>{t.about.description2}</p>
              </div>
              
              <div className="about-details">
                <div className="detail-item">
                  <div className="detail-icon">
                    <FaUser />
                  </div>
                  <div className="detail-content">
                    <h4>{t.about.details.age}</h4>
                    <p>16</p>
                  </div>
                </div>
                <div className="detail-item">
                  <div className="detail-icon">
                    <FaMapMarkerAlt />
                  </div>
                  <div className="detail-content">
                    <h4>{t.about.details.location}</h4>
                    <p>Khiva, Uzbekistan</p>
                  </div>
                </div>
                <div className="detail-item">
                  <div className="detail-icon">
                    <FaCode />
                  </div>
                  <div className="detail-content">
                    <h4>{t.about.details.occupation}</h4>
                    <p>{language === 'uz' ? 'Dasturchi' : language === 'ru' ? 'Разработчик' : 'Developer'}</p>
                  </div>
                </div>
                <div className="detail-item">
                  <div className="detail-icon">
                    <FaProjectDiagram />
                  </div>
                  <div className="detail-content">
                    <h4>{t.about.details.interests}</h4>
                    <p>{language === 'uz' ? 'Kodlash, Dizayn, Texnologiya' : language === 'ru' ? 'Кодирование, Дизайн, Технологии' : 'Coding, Design, Technology'}</p>
                  </div>
                </div>
              </div>
              
              <div className="about-values">
                <h3>{language === 'uz' ? 'Mening Qadriyatlarim' : language === 'ru' ? 'Мои Ценности' : 'My Values'}</h3>
                <div className="values-grid">
                  <div className="value-card">
                    <div className="value-icon">🔥</div>
                    <h4>{t.about.values.passion}</h4>
                  </div>
                  <div className="value-card">
                    <div className="value-icon">📚</div>
                    <h4>{t.about.values.learning}</h4>
                  </div>
                  <div className="value-card">
                    <div className="value-icon">⭐</div>
                    <h4>{t.about.values.quality}</h4>
                  </div>
                  <div className="value-card">
                    <div className="value-icon">🎨</div>
                    <h4>{t.about.values.creativity}</h4>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-image">
              <div className="khiva-card">
                <div className="khiva-header">
                  <h3>🎯 {language === 'uz' ? 'Xivalik Dasturchi' : language === 'ru' ? 'Хивинский Разработчик' : 'Khiva Developer'}</h3>
                </div>
                <div className="khiva-content">
                  <p>
                    {language === 'uz' 
                      ? "Xiva - O'zbekistonning qadimiy va madaniy shahri. Men ushbu go'zal shaharning kelajak avlod dasturchisiman."
                      : language === 'ru'
                      ? "Хива - древний и культурный город Узбекистана. Я будущий разработчик из этого прекрасного города."
                      : "Khiva is an ancient and cultural city of Uzbekistan. I am the future generation developer from this beautiful city."}
                  </p>
                  <div className="khiva-features">
                    <span>🏛️ {language === 'uz' ? 'Qadimiy meros' : language === 'ru' ? 'Древнее наследие' : 'Ancient Heritage'}</span>
                    <span>💡 {language === 'uz' ? 'Zamonaviy texnologiya' : language === 'ru' ? 'Современная технология' : 'Modern Technology'}</span>
                    <span>🚀 {language === 'uz' ? 'Kelajak ko\'rinishi' : language === 'ru' ? 'Видение будущего' : 'Future Vision'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t.skills.title}</h2>
            <p className="section-subtitle">{t.skills.description}</p>
          </div>
          <div className="skills-content">
            <div className="skills-grid">
              <div className="skill-card">
                <div className="skill-icon">
                  <FaReact />
                </div>
                <h3>React</h3>
                <p>{t.skills.react}</p>
                <div className="skill-level">
                  <div className="level-bar">
                    <div className="level-progress" style={{width: '90%'}}></div>
                  </div>
                  <span>90%</span>
                </div>
              </div>
              <div className="skill-card">
                <div className="skill-icon">
                  <FaJs />
                </div>
                <h3>JavaScript</h3>
                <p>{t.skills.js}</p>
                <div className="skill-level">
                  <div className="level-bar">
                    <div className="level-progress" style={{width: '85%'}}></div>
                  </div>
                  <span>85%</span>
                </div>
              </div>
              <div className="skill-card">
                <div className="skill-icon">
                  <FaHtml5 />
                </div>
                <h3>HTML5</h3>
                <p>{t.skills.html}</p>
                <div className="skill-level">
                  <div className="level-bar">
                    <div className="level-progress" style={{width: '95%'}}></div>
                  </div>
                  <span>95%</span>
                </div>
              </div>
              <div className="skill-card">
                <div className="skill-icon">
                  <FaCss3 />
                </div>
                <h3>CSS3</h3>
                <p>{t.skills.css}</p>
                <div className="skill-level">
                  <div className="level-bar">
                    <div className="level-progress" style={{width: '88%'}}></div>
                  </div>
                  <span>88%</span>
                </div>
              </div>
              <div className="skill-card">
                <div className="skill-icon">
                  <FaNode />
                </div>
                <h3>Node.js</h3>
                <p>{t.skills.node}</p>
                <div className="skill-level">
                  <div className="level-bar">
                    <div className="level-progress" style={{width: '75%'}}></div>
                  </div>
                  <span>75%</span>
                </div>
              </div>
              <div className="skill-card">
                <div className="skill-icon">
                  <FaDatabase />
                </div>
                <h3>MongoDB</h3>
                <p>{language === 'uz' ? 'NoSQL ma\'lumotlar bazasi' : language === 'ru' ? 'NoSQL база данных' : 'NoSQL database'}</p>
                <div className="skill-level">
                  <div className="level-bar">
                    <div className="level-progress" style={{width: '70%'}}></div>
                  </div>
                  <span>70%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t.projects.title}</h2>
          </div>
          <div className="projects-content">
            <div className="project-showcase">
              <div className="project-display">
                <div className={`project-slide ${activeProject === 0 ? 'active' : ''}`}>
                  <div className="project-image">
                    <div className="project-visual">
                      <div className="code-preview">
                        <pre>{`function ProjectOne() {\n  return (\n    <div>\n      <h1>E-commerce</h1>\n      <p>Full-stack solution</p>\n    </div>\n  );\n}`}</pre>
                      </div>
                    </div>
                  </div>
                  <div className="project-info">
                    <h3>{t.projects.project1.title}</h3>
                    <p>{t.projects.project1.description}</p>
                    <div className="project-tech">
                      <span>React</span>
                      <span>Node.js</span>
                      <span>MongoDB</span>
                      <span>Stripe</span>
                    </div>
                  </div>
                </div>
                
                <div className={`project-slide ${activeProject === 1 ? 'active' : ''}`}>
                  <div className="project-image">
                    <div className="project-visual">
                      <div className="code-preview">
                        <pre>{`function ProjectTwo() {\n  return (\n    <div>\n      <h1>Task Manager</h1>\n      <p>Productivity app</p>\n    </div>\n  );\n}`}</pre>
                      </div>
                    </div>
                  </div>
                  <div className="project-info">
                    <h3>{t.projects.project2.title}</h3>
                    <p>{t.projects.project2.description}</p>
                    <div className="project-tech">
                      <span>React Native</span>
                      <span>Firebase</span>
                      <span>Redux</span>
                    </div>
                  </div>
                </div>
                
                <div className={`project-slide ${activeProject === 2 ? 'active' : ''}`}>
                  <div className="project-image">
                    <div className="project-visual">
                      <div className="code-preview">
                        <pre>{`function ProjectThree() {\n  return (\n    <div>\n      <h1>Weather App</h1>\n      <p>Real-time data</p>\n    </div>\n  );\n}`}</pre>
                      </div>
                    </div>
                  </div>
                  <div className="project-info">
                    <h3>{t.projects.project3.title}</h3>
                    <p>{t.projects.project3.description}</p>
                    <div className="project-tech">
                      <span>React</span>
                      <span>API</span>
                      <span>Chart.js</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="project-controls">
                <button 
                  className={`project-btn ${activeProject === 0 ? 'active' : ''}`}
                  onClick={() => setActiveProject(0)}
                >
                  01
                </button>
                <button 
                  className={`project-btn ${activeProject === 1 ? 'active' : ''}`}
                  onClick={() => setActiveProject(1)}
                >
                  02
                </button>
                <button 
                  className={`project-btn ${activeProject === 2 ? 'active' : ''}`}
                  onClick={() => setActiveProject(2)}
                >
                  03
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t.contact.title}</h2>
            <p className="section-subtitle">{t.contact.description}</p>
          </div>
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-card">
                <h3>{t.contact.subtitle}</h3>
                
                <div className="contact-details">
                  <div className="contact-item">
                    <div className="contact-icon">
                      <FaUser />
                    </div>
                    <div className="contact-text">
                      <h4>{language === 'uz' ? 'Ism' : language === 'ru' ? 'Имя' : 'Name'}</h4>
                      <p>Xamrayev Ibodulla</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-icon">
                      <FaMapMarkerAlt />
                    </div>
                    <div className="contact-text">
                      <h4>{t.about.details.location}</h4>
                      <p>Khiva, Uzbekistan</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-icon">
                      <FaEnvelope />
                    </div>
                    <div className="contact-text">
                      <h4>Email</h4>
                      <p>ibodulla.dev@example.com</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-icon">
                      <FaPhone />
                    </div>
                    <div className="contact-text">
                      <h4>{language === 'uz' ? 'Telefon' : language === 'ru' ? 'Телефон' : 'Phone'}</h4>
                      <p>+998 (33) 140-69-09</p>
                    </div>
                  </div>
                </div>
                
                <div className="social-section">
                  <h4>{t.contact.social}</h4>
                  <div className="social-links">
                    <a href="#github" className="social-link">
                      <FaGithub />
                    </a>
                    <a href="#telegram" className="https://t.me/Ibodulla590">
                      <FaTelegram />
                    </a>
                    <a href="#instagram" className="social-link">
                      <FaInstagram />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="contact-form">
              <div className="form-card">
                <h3>{t.contact.form.send}</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <input type="text" placeholder={t.contact.form.name} required />
                  </div>
                  <div className="form-group">
                    <input type="email" placeholder={t.contact.form.email} required />
                  </div>
                  <div className="form-group">
                    <textarea placeholder={t.contact.form.message} rows="5" required></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary">
                    {t.contact.form.send} <span className="arrow">→</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-main">
              <div className="footer-logo">
                <FaCode /> Ibodulla<span className="dot">.</span>
              </div>
              <p className="footer-text">
                {language === 'uz' 
                  ? "Kelajak dasturchisi, bugundan boshlab"
                  : language === 'ru'
                  ? "Разработчик будущего, начиная с сегодня"
                  : "Future developer, starting today"}
              </p>
            </div>
            
            <div className="footer-info">
              <p className="footer-rights">
                &copy; {new Date().getFullYear()} Xamrayev Ibodulla. {t.footer.rights}
              </p>
              <p className="footer-location">
                <FaMapMarkerAlt /> Khiva, Uzbekistan | {t.footer.made} ❤️
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;