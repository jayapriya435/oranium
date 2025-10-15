import React, { useState } from 'react';
const bgImage = require('../images/coding_bgmain.webp');

const StartingPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');

  const courseCategories = {
    'testing-qa': {
      name: 'Software Testing & QA Automation',
      courses: [
        'Manual Testing (Foundations & SDLC)',
        'Selenium Automation with Java',
        'Selenium + Cucumber + TestNG Hybrid Framework',
        'API Automation – Postman & RestAssured',
        'Mobile App Testing – Appium',
        'Performance Testing – JMeter',
        'Cypress End-to-End Automation (JavaScript)',
        'Playwright Automation with TypeScript',
        'WebdriverIO with JavaScript',
        'TestNG, Maven, and Jenkins Integration',
        'Continuous Testing with GitHub Actions / CI-CD',
        'Advanced Test Automation Framework Design',
        'API & Web Service Testing with SOAPUI',
        'Automation with Python (PyTest & Selenium)'
      ]
    },
    'fullstack-dev': {
      name: 'Full Stack Development',
      courses: [
        'Java Full Stack (Spring Boot + React)',
        'Python Full Stack (Django + React)',
        'MERN Stack (MongoDB, Express, React, Node)',
        'MEAN Stack (MongoDB, Express, Angular, Node)',
        'React + Node.js Developer Program',
        'Frontend Development with React & Redux',
        'Angular Development with TypeScript',
        'UI/UX Design (Figma + Adobe XD + Design Systems)'
      ]
    },
    'cloud-devops': {
      name: 'Cloud & DevOps',
      courses: [
        'AWS Cloud Practitioner to Solutions Architect',
        'DevOps with AWS (CI/CD Pipelines + Docker + Kubernetes)',
        'Azure DevOps & Cloud Administration',
        'Google Cloud (GCP) – Foundations & Deployment',
        'Terraform & Infrastructure as Code (IaC)',
        'Docker & Kubernetes Mastery',
        'Jenkins for CI/CD Automation',
        'Ansible for Configuration Management',
        'AWS EKS & Microservices Deployment'
      ]
    },
    'data-ai': {
      name: 'Data Science, AI & Analytics',
      courses: [
        'Data Science with Python',
        'Machine Learning using Scikit-learn & TensorFlow',
        'Deep Learning & Neural Networks',
        'Artificial Intelligence (AI) Foundations',
        'Power BI & Data Visualization',
        'Tableau for Data Analytics',
        'SQL & Database Management',
        'Advanced Excel & Business Analytics'
      ]
    },
    'enterprise-security': {
      name: 'Enterprise, CRM & Security',
      courses: [
        'Cybersecurity & Ethical Hacking',
        'Network Security & Penetration Testing',
        'Salesforce Administration & Development',
        'ServiceNow Administration',
        'Cloud Security & Compliance (AWS/Azure)'
      ]
    },
    'career-programs': {
      name: 'Add-On / Career-Focused Programs',
      courses: [
        'Automation Framework Design Project',
        'Resume, Git, and LinkedIn Optimization',
        'Interview Preparation & Mock Assessment',
        'Placement Readiness & Real-World Project Labs'
      ]
    }
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setSelectedCourse('');
  };

  return (
    <section id="home" style={{
      width: '100vw',
      height: '80vh',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      marginBottom: '-10px'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 1,
        filter: 'brightness(0.5)',
        zIndex: 1
      }}></div>

      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(255, 255, 255, 0.2)',
        zIndex: 2
      }}></div>

      <div className="mobile-content" style={{
        position: 'absolute',
        left: '5%',
        top: '50%',
        transform: 'translateY(-50%)',
        maxWidth: '750px',
        zIndex: 3
      }}>
        <h1 style={{
          fontSize: '4.5rem',
          fontWeight: '700',
          marginBottom: '1.5rem',
          lineHeight: '1.2',
          animation: 'fadeInUp 1s ease-out',
          whiteSpace: 'nowrap'
        }}>
          <span style={{ color: '#ffffff', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.8)' }}>Train. Transform.</span><br/>
          <span style={{ color: '#4a90e2', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.8)' }}>Get Placed.</span>
        </h1>
        <p style={{
          color: '#ffffff',
          fontSize: '1.3rem',
          lineHeight: '1.8',
          textShadow: '2px 2px 4px rgba(0, 0, 0, 0.8)',
          opacity: 1,
          maxWidth: '750px',
          fontWeight: '500'
        }}>
         Upgrade your skills with Oraniumtech’s industry-focused IT courses and secure your dream job through our trusted placement network<br/>  
        </p>
        
        <button 
          className="mobile-register-btn"
          onClick={() => setShowForm(true)}
          style={{
            display: 'none',
            background: 'linear-gradient(135deg, #00315d 0%, #004080 50%, #0066cc 100%)',
            color: 'white',
            border: '2px solid rgba(255,255,255,0.2)',
            padding: '1rem 2rem',
            justifyContent: 'center',
            alignItems: 'center',
    
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: '600',
            boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.2)',
            margin: '2rem auto 0 auto',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)'
          }}
        >
          Register Now
        </button>
      </div>

      <div className={`starting-form ${!showForm ? 'mobile-hidden' : ''}`} style={{
        position: 'absolute',
        right: '15%',
        top: '50%',
        transform: 'translateY(-50%) perspective(1000px) rotateY(-5deg)',
        width: '400px',
        background: 'transparent',
        backdropFilter: 'blur(25px)',
        borderRadius: '25px',
        padding: '1.5rem',
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2), inset 0 2px 4px rgba(255, 255, 255, 0.4), inset 0 -2px 4px rgba(0, 0, 0, 0.1), 0 15px 35px rgba(59, 130, 246, 0.15)',
        border: '2px solid rgba(255, 255, 255, 0.3)',
        zIndex: 3,
        animation: 'slideInRight 1s ease-out 0.5s both',
        display: showForm ? 'block' : 'block'
      }}>
        <button 
          className="close-form-btn"
          onClick={() => setShowForm(false)}
          style={{
            display: 'none',
            position: 'absolute',
            top: '10px',
            right: '10px',
            background: 'rgba(255, 255, 255, 0.2)',
            border: 'none',
            borderRadius: '50%',
            width: '30px',
            height: '30px',
            cursor: 'pointer',
            fontSize: '18px',
            color: '#ffffff',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.3s ease'
          }}
        >
          ×
        </button>
        <h3 style={{
          color: '#ffffff',
          fontSize: '1.8rem',
          fontWeight: '700',
          marginBottom: '1rem',
          textAlign: 'center',
          textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
        }}>Register Now</h3>
        
        <form style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <input type="text" placeholder="Full Name" style={{
            padding: '0.4rem 0.6rem', 
            borderRadius: '12px', 
            border: '2px solid rgba(255, 255, 255, 0.4)',
            background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 248, 255, 0.9) 50%, rgba(255, 255, 255, 0.85) 100%)', 
            backdropFilter: 'blur(15px)', 
            fontSize: '0.9rem',
            color: '#1a365d', 
            outline: 'none', 
            boxShadow: 'inset 2px 2px 6px rgba(0, 0, 0, 0.1), inset -2px -2px 6px rgba(255, 255, 255, 0.8), 0 4px 12px rgba(0, 49, 93, 0.15)', 
            fontWeight: '600',
            transition: 'all 0.3s ease'
          }} />
          <input type="tel" placeholder="Mobile Number" style={{
            padding: '0.4rem 0.6rem', 
            borderRadius: '12px', 
            border: '2px solid rgba(255, 255, 255, 0.4)',
            background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 248, 255, 0.9) 50%, rgba(255, 255, 255, 0.85) 100%)', 
            backdropFilter: 'blur(15px)', 
            fontSize: '0.9rem',
            color: '#1a365d', 
            outline: 'none', 
            boxShadow: 'inset 2px 2px 6px rgba(0, 0, 0, 0.1), inset -2px -2px 6px rgba(255, 255, 255, 0.8), 0 4px 12px rgba(0, 49, 93, 0.15)', 
            fontWeight: '600',
            transition: 'all 0.3s ease'
          }} />
          <input type="email" placeholder="Email ID" style={{
            padding: '0.4rem 0.6rem', 
            borderRadius: '12px', 
            border: '2px solid rgba(255, 255, 255, 0.4)',
            background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 248, 255, 0.9) 50%, rgba(255, 255, 255, 0.85) 100%)', 
            backdropFilter: 'blur(15px)', 
            fontSize: '0.9rem',
            color: '#1a365d', 
            outline: 'none', 
            boxShadow: 'inset 2px 2px 6px rgba(0, 0, 0, 0.1), inset -2px -2px 6px rgba(255, 255, 255, 0.8), 0 4px 12px rgba(0, 49, 93, 0.15)', 
            fontWeight: '600',
            transition: 'all 0.3s ease'
          }} />
          <select 
            value={selectedCategory}
            onChange={handleCategoryChange}
            className="custom-select"
            style={{
              padding: '0.4rem 0.6rem', 
              borderRadius: '12px', 
              border: '2px solid rgba(255, 255, 255, 0.4)',
              background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 248, 255, 0.9) 50%, rgba(255, 255, 255, 0.85) 100%)', 
              backdropFilter: 'blur(15px)', 
              fontSize: '0.9rem',
              color: '#1a365d', 
              outline: 'none', 
              boxShadow: 'inset 2px 2px 6px rgba(0, 0, 0, 0.1), inset -2px -2px 6px rgba(255, 255, 255, 0.8), 0 4px 12px rgba(0, 49, 93, 0.15)', 
              fontWeight: '600', 
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}>
            <option value="">Select Course Category</option>
            {Object.entries(courseCategories).map(([key, category]) => (
              <option key={key} value={key}>{category.name}</option>
            ))}
          </select>
          <select 
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            disabled={!selectedCategory}
            className="custom-select"
            style={{
              padding: '0.4rem 0.6rem', 
              borderRadius: '12px', 
              border: '2px solid rgba(255, 255, 255, 0.4)',
              background: selectedCategory 
                ? 'linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 248, 255, 0.9) 50%, rgba(255, 255, 255, 0.85) 100%)' 
                : 'linear-gradient(145deg, rgba(200, 200, 200, 0.7) 0%, rgba(220, 220, 220, 0.6) 50%, rgba(200, 200, 200, 0.5) 100%)', 
              backdropFilter: 'blur(15px)', 
              fontSize: '0.9rem',
              color: selectedCategory ? '#1a365d' : '#64748b', 
              outline: 'none', 
              boxShadow: selectedCategory 
                ? 'inset 2px 2px 6px rgba(0, 0, 0, 0.1), inset -2px -2px 6px rgba(255, 255, 255, 0.8), 0 4px 12px rgba(0, 49, 93, 0.15)' 
                : 'inset 1px 1px 3px rgba(0, 0, 0, 0.05), inset -1px -1px 3px rgba(255, 255, 255, 0.4)', 
              fontWeight: '600', 
              transition: 'all 0.3s ease',
              cursor: selectedCategory ? 'pointer' : 'not-allowed',
              opacity: selectedCategory ? 1 : 0.7
            }}>
            <option value="">Select Specific Course</option>
            {selectedCategory && courseCategories[selectedCategory].courses.map((course, index) => (
              <option key={index} value={course}>{course}</option>
            ))}
          </select>
          <button type="submit" style={{
            background: 'linear-gradient(135deg, #00315d 0%, #004080 50%, #0066cc 100%)',
            color: 'white', border: '2px solid rgba(255,255,255,0.2)', padding: '0.7rem 1.5rem',
            borderRadius: '20px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: '600',
            boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.2)',
            marginTop: '0.5rem', textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',

          }}>Register Now</button>
        </form>
      </div>

      <style>
        {`
          .custom-select option {
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.98) 0%, rgba(240, 248, 255, 0.95) 50%, rgba(255, 255, 255, 0.92) 100%) !important;
            color: #1a365d !important;
            padding: 0.6rem 1rem !important;
            font-weight: 600 !important;
            border: none !important;
            margin: 2px 0 !important;
            border-radius: 8px !important;
          }
          .custom-select option:hover {
            background: linear-gradient(145deg, rgba(59, 130, 246, 0.9) 0%, rgba(37, 99, 235, 0.85) 50%, rgba(29, 78, 216, 0.8) 100%) !important;
            color: white !important;
            box-shadow: inset 1px 1px 3px rgba(255, 255, 255, 0.3), inset -1px -1px 3px rgba(0, 0, 0, 0.2) !important;
          }
          .custom-select option:checked, .custom-select option:selected {
            background: linear-gradient(145deg, #00315d 0%, #004080 50%, #0066cc 100%) !important;
            color: white !important;
            font-weight: 700 !important;
          }
          @keyframes fadeInUp {
            0% {
              opacity: 0;
              transform: translateY(30px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes slideInRight {
            0% {
              opacity: 0;
              transform: translateY(-50%) translateX(50px);
            }
            100% {
              opacity: 1;
              transform: translateY(-50%) translateX(0);
            }
          }
          @keyframes blink {
            0%, 50% { opacity: 1; }
            25%, 75% { opacity: 0.3; }
          }
          @media (max-width: 768px) {
            #home {
              height: auto !important;
              min-height: 100vh !important;
              flex-direction: column !important;
              padding: 2rem 1rem !important;
            }
            .mobile-content {
              position: relative !important;
              left: auto !important;
              top: auto !important;
              transform: none !important;
              max-width: 100% !important;
              text-align: center !important;
              margin-bottom: 2rem !important;
            }
            .mobile-content h1 {
              font-size: 2.5rem !important;
              white-space: normal !important;
            }
            .mobile-content p {
              font-size: 1.1rem !important;
              max-width: 100% !important;
            }
            .mobile-register-btn {
              display: block !important;
            }
            .starting-form {
              position: relative !important;
              right: auto !important;
              top: auto !important;
              transform: none !important;
              width: 100% !important;
              max-width: 400px !important;
              margin: 2rem auto 0 !important;
              padding: 1.5rem !important;
            }
            .starting-form.mobile-hidden {
              display: none !important;
            }
            .close-form-btn {
              display: flex !important;
            }
            .close-form-btn:hover {
              background: rgba(255, 255, 255, 0.3) !important;
              transform: scale(1.1) !important;
            }
            .starting-form h3 {
              font-size: 1.5rem !important;
            }
            .starting-form input, .starting-form select {
              font-size: 0.9rem !important;
              padding: 0.7rem 0.8rem !important;
            }
            .starting-form button {
              padding: 0.8rem 1.5rem !important;
              font-size: 0.9rem !important;
            }
          }
        `}
      </style>
    </section>
  );
};

export default StartingPage;