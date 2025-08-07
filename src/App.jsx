import React from 'react';
import './App.css';
import logo from './assets/logo.png';

function App() {
  const links = {
    connect: {
      title: "💬 Let's Connect",
      items: [
        {
          name: "Book a Call",
          url: "https://calendly.com/silas-brandgoto/30min",
          description: "Schedule a 30-minute conversation about your project"
        }
      ]
    },
    main: {
      title: "👤 Main Website",
      items: [
        {
          name: "About Silas",
          url: "https://www.silasabiodun.com/",
          description: "Learn more about my journey and work"
        }
      ]
    },
    newsletter: {
      title: "📩 Newsletter",
      items: [
        {
          name: "Unfiltered Newsletter",
          url: "https://unfiltered.silasabiodun.com/",
          description: "Weekly insights and unfiltered thoughts"
        }
      ]
    },
    building: {
      title: "🛠️ What I'm Building",
      items: [
        {
          name: "BrandGoto, SmartLaunch & Other Projects",
          url: "https://links.brandgoto.com/",
          description: "Current projects and innovations"
        },
        {
          name: "Match Point",
          url: "#",
          description: "Coming Soon - Stay tuned!",
          comingSoon: true
        },
        {
          name: "AI Blog Generator",
          url: "#",
          description: "Coming Soon - AI-powered content creation",
          comingSoon: true
        }
      ]
    },
    socials: {
      title: "🌐 Socials & GitHub",
      items: [
        {
          name: "X (Twitter)",
          url: "https://x.com/Ayomide_muyi",
          description: "Follow my daily thoughts and updates"
        },
        {
          name: "Instagram",
          url: "https://www.instagram.com/xilssilas/",
          description: "Visual snippets of my life and work"
        },
        {
          name: "LinkedIn",
          url: "https://www.linkedin.com/in/abiodun-silas-timi/",
          description: "Professional journey and connections"
        },
        {
          name: "GitHub",
          url: "https://github.com/Nerdyxils/",
          description: "Code, projects, and open source work"
        }
      ]
    }
  };

  const handleLinkClick = (url, comingSoon) => {
    if (comingSoon) {
      return; // Don't navigate for coming soon items
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="app">
      <div className="container">
        {/* Logo Section */}
        <div className="logo-section">
          <div className="logo-placeholder">
            <img src={logo} alt="Silas Abiodun" className="logo-image" />
          </div>
        </div>

        {/* Intro Section */}
        <div className="intro-section">
          <h1 className="title">Silas Abiodun</h1>
          <p className="subtitle">
            Developer • Entrepreneur • Problem Solver
          </p>
          <p className="tagline">
            Let's build something amazing together
          </p>
        </div>

        {/* Links Sections */}
        <div className="links-container">
          {Object.entries(links).map(([key, section]) => (
            <div key={key} className="link-section">
              <h2 className="section-title">{section.title}</h2>
              <div className="links-grid">
                {section.items.map((link, index) => (
                  <button
                    key={index}
                    className={`link-card ${link.comingSoon ? 'coming-soon' : ''}`}
                    onClick={() => handleLinkClick(link.url, link.comingSoon)}
                    disabled={link.comingSoon}
                  >
                    <div className="link-content">
                      <h3 className="link-title">{link.name}</h3>
                      <p className="link-description">{link.description}</p>
                    </div>
                    {!link.comingSoon && (
                      <div className="link-arrow">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M7 17L17 7M17 7H7M17 7V17"/>
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="footer">
          <p className="footer-text">
            Built with ❤️ by Silas Abiodun
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
