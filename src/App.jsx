import "./App.css";
import work1 from "./assets/images/img2.jpeg";
import work2 from "./assets/images/img3.jpeg";
import work3 from "./assets/images/img4.jpeg";
import work4 from "./assets/images/img5.jpeg";
import work5 from "./assets/images/img6.jpeg";
import work6 from "./assets/images/img7.jpeg";

export default function Portfolio() {
  const skills = [
    "Brand Strategy",
    "Logo Design",
    "Visual Identity",
    "Packaging Design",
    "Social Media Creatives",
    "Poster Design",
    "UI Design",
    "Typography",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Figma",
    "CorelDRAW",
  ];

  const services = [
    {
      title: "Brand Identity",
      description:
        "Crafting memorable visual systems that make your brand instantly recognizable.",
    },
    {
      title: "Packaging Design",
      description:
        "Designing premium packaging that stands out on shelves and builds trust.",
    },
    {
      title: "Social Media Content",
      description:
        "Creating scroll-stopping creatives for Instagram, Facebook, and promotional campaigns.",
    },
    {
      title: "Print & Marketing",
      description:
        "From posters to brochures, every print asset is designed with impact in mind.",
    },
  ];

  const projects = [
    {
      image: work1,
      title: "Luxury Brand Launch",
      category: "Branding",
      description:
        "A bold identity system built for a premium skincare launch.",
    },
    {
      image: work2,
      title: "Social Campaign Series",
      category: "Social Media",
      description:
        "High-energy campaign visuals tailored for digital engagement.",
    },
    {
      image: work3,
      title: "Modern Logo Collection",
      category: "Logo Design",
      description: "A compact, elegant logo suite for a growing startup.",
    },
    {
      image: work4,
      title: "Event Poster Design",
      category: "Print",
      description: "A clean, cinematic poster crafted for a flagship event.",
    },
    {
      image: work5,
      title: "Packaging Refresh",
      category: "Packaging",
      description:
        "An elevated packaging direction that strengthened product presence.",
    },
    {
      image: work6,
      title: "Creative Direction",
      category: "Campaign",
      description:
        "A full visual narrative designed to connect with modern audiences.",
    },
  ];

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#home">
          Rushikesh Desai
        </a>
        <nav className="site-nav">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="home">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Creative Graphic Designer</p>
            <div className="hero-badge">
              Branding • Packaging • Social Media
            </div>
            <h1>Designing bold visuals that make brands unforgettable.</h1>
            <p className="hero-text">
              I’m Rushi Desai, a passionate designer blending strategy,
              aesthetics, and storytelling to create work that feels premium,
              modern, and memorable.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#portfolio">
                View Portfolio
              </a>
              <a className="button secondary" href="#contact">
                Let’s Talk
              </a>
            </div>
            <ul className="hero-highlights">
              <li>6+ years of experience</li>
              <li>250+ creative projects</li>
              <li>Trusted by growing brands</li>
            </ul>
          </div>
        </section>

        <section className="stats-section">
          <article>
            <strong>6+</strong>
            <span>Years Experience</span>
          </article>
          <article>
            <strong>250+</strong>
            <span>Projects Delivered</span>
          </article>
          <article>
            <strong>180+</strong>
            <span>Happy Clients</span>
          </article>
          <article>
            <strong>15+</strong>
            <span>Brand Campaigns</span>
          </article>
        </section>

        <section id="about" className="section">
          <div className="section-heading">
            <p className="eyebrow">About Me</p>
            <h2>
              Every design I create is built to connect, convert, and leave a
              lasting impression.
            </h2>
          </div>
          <p className="section-text">
            I help businesses express their ideas with confidence through clean
            layouts, strong visual identity, and thoughtful creative direction.
            Whether it’s a logo, packaging, campaign artwork, or digital social
            content, I focus on making each piece feel polished, purposeful, and
            premium.
          </p>
        </section>

        <section id="services" className="section">
          <div className="section-heading">
            <p className="eyebrow">My Services</p>
            <h2>Creative solutions tailored for modern brands.</h2>
          </div>
          <div className="card-grid">
            {services.map((service, index) => (
              <article className="info-card" key={index}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="portfolio" className="section">
          <div className="section-heading">
            <p className="eyebrow">Portfolio</p>
            <h2>
              Selected work that reflects strategy, creativity, and detail.
            </h2>
          </div>
          <div className="portfolio-grid">
            {projects.map((project, index) => (
              <article className="portfolio-card" key={index}>
                <img src={project.image} alt={project.title} />
                <div className="portfolio-content">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-heading">
            <p className="eyebrow">Skills</p>
            <h2>Tools and expertise built for execution and elegance.</h2>
          </div>
          <div className="skills-list">
            {skills.map((skill, index) => (
              <span className="skill-pill" key={index}>
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-card">
            <p className="eyebrow">Contact</p>
            <h2>Let’s create something stunning together.</h2>
            <p>
              Available for branding, posters, social campaigns, packaging, and
              creative direction.
            </p>
            <a href="tel:+918459992351">
              Call: +91 8459992351 / WhatsApp: +91 9561415805
            </a>
            <br />
            <a href="mailto:rushikeshdesai805@gmail.com">
              Gmail: rushikeshdesai805@gmail.com
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
