"use client";

import Image from "next/image";
import { Mail, Download, ExternalLink, ChevronRight, Code2, Database, Layout, Sun, Moon, Calendar, MapPin, Menu, X, GraduationCap, Terminal } from "lucide-react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import styles from "./page.module.css";

const LinkedinIcon = ({ size = 24, color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

// Animation Variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const mobileMenuVariants = {
  closed: { opacity: 0, y: -20 },
  open: { opacity: 1, y: 0, transition: { duration: 0.3 } }
};

const frontendSkills = [
  { name: 'HTML5', icon: 'html5-plain' },
  { name: 'CSS3', icon: 'css3-plain' },
  { name: 'JavaScript', icon: 'javascript-plain' },
  { name: 'TypeScript', icon: 'typescript-plain' },
  { name: 'ReactJS', icon: 'react-original' },
  { name: 'Next.js', icon: 'nextjs-original' },
  { name: 'Tailwind CSS', icon: 'tailwindcss-original' },
  { name: 'Bootstrap', icon: 'bootstrap-plain' },
];

const backendSkills = [
  { name: 'NodeJS', icon: 'nodejs-plain' },
  { name: 'Express', icon: 'express-original' },
];

const databaseSkills = [
  { name: 'MySQL', icon: 'mysql-plain' },
  { name: 'MongoDB', icon: 'mongodb-plain' },
  { name: 'PostgreSQL', icon: 'postgresql-plain' },
];

const toolsSkills = [
  { name: 'Python', icon: 'python-plain' },
  { name: 'C++', icon: 'cplusplus-plain' },
  { name: 'C', icon: 'c-plain' },
  { name: 'Java', icon: 'java-plain' },
  { name: 'Git', icon: 'git-plain' },
  { name: 'GitHub', icon: 'github-original' },
];

const heroTitles = [
  "Web Developer.",
  "Frontend Developer.",
  "UI/UX Developer.",
  "Full Stack Developer."
];

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
    // Mouse tracker
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Check local storage for theme preference
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    }

    // Title Rotator
    const titleInterval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % heroTitles.length);
    }, 3000);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(titleInterval);
    };
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <main className={styles.main}>
      {/* Modern Custom Cursor */}
      <motion.div
        className={styles.cursorDot}
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{ type: "tween", ease: "linear", duration: 0 }}
      />
      <motion.div
        className={styles.cursorOutline}
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20, mass: 0.5 }}
      />

      {/* Modern Animated Background */}
      <div className={styles.bgWrapper}>
        <div className={styles.blob1}></div>
        <div className={styles.blob2}></div>
        <div className={styles.blob3}></div>
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={styles.nav}
      >
        <div className={styles.container} style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
          <div className={styles.logo}>Mansi<span className="gradient-text">.</span></div>

          <div className={styles.navLinks}>
            <a href="#home" className={styles.navLink}>Home</a>
            <a href="#about" className={styles.navLink}>About</a>
            <a href="#education" className={styles.navLink}>Education</a>
            <a href="#skills" className={styles.navLink}>Skills</a>
            <a href="#experience" className={styles.navLink}>Experience</a>
            <a href="#projects" className={styles.navLink}>Projects</a>
            <a href="#contact" className={styles.navLink}>Contact</a>

            {/* Theme Toggle Button */}
            {mounted && (
              <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Toggle Theme">
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            )}

            {/* Mobile Hamburger Button */}
            <button
              className={styles.mobileMenuBtn}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
          >
            <a href="#home" className={styles.mobileNavLink} onClick={closeMobileMenu}>Home</a>
            <a href="#about" className={styles.mobileNavLink} onClick={closeMobileMenu}>About</a>
            <a href="#education" className={styles.mobileNavLink} onClick={closeMobileMenu}>Education</a>
            <a href="#skills" className={styles.mobileNavLink} onClick={closeMobileMenu}>Skills</a>
            <a href="#experience" className={styles.mobileNavLink} onClick={closeMobileMenu}>Experience</a>
            <a href="#projects" className={styles.mobileNavLink} onClick={closeMobileMenu}>Projects</a>
            <a href="#contact" className={styles.mobileNavLink} onClick={closeMobileMenu}>Contact</a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.hero} id="home">
          <motion.div
            className={styles.heroContent}
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span variants={fadeInUp} className={styles.greeting}>Hi there, I am</motion.span>
            <motion.h1 variants={fadeInUp} className={styles.title} style={{ marginBottom: '0.5rem' }}>
              Mansi Sharma
            </motion.h1>
            <motion.div variants={fadeInUp} className={styles.roleTitleWrapper}>
              <AnimatePresence>
                <motion.div
                  key={titleIndex}
                  initial={{ y: 40 }}
                  animate={{ y: 0 }}
                  exit={{ y: -40 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className={styles.roleTitle}
                >
                  <span className="gradient-text">{heroTitles[titleIndex]}</span>
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <motion.p variants={fadeInUp} className={styles.subtitle}>
              A highly motivated Web Development Fresher passionate about building responsive,
              user-friendly web applications. Eager to learn, grow, and craft beautiful digital experiences.
            </motion.p>
            <motion.div variants={fadeInUp} className={styles.heroActions}>
              <a href="#contact" className="btn-primary">
                Let's Talk <ChevronRight size={18} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '4px' }} />
              </a>
              <a href="#projects" className="btn-secondary">View Work</a>
            </motion.div>
          </motion.div>

          <motion.div
            className={styles.imageWrapper}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            >
              <Image
                src="/mns.jpeg"
                alt="Mansi Sharma"
                width={400}
                height={400}
                className={styles.profileImage}
                priority
              />
            </motion.div>
          </motion.div>
        </section>

        {/* About Section (Professional Summary) */}
        <motion.section
          className={styles.section} id="about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="section-title">Professional <span className="gradient-text">Summary</span></motion.h2>

          <motion.div variants={fadeInUp} className="glass-card" style={{ padding: '3rem 2rem', textAlign: 'center', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', background: 'var(--accent-gradient)', color: 'white', padding: '0.4rem 1.5rem', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '1px', boxShadow: '0 4px 15px rgba(192, 132, 252, 0.4)' }}>
              ABOUT ME
            </div>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.9', color: 'var(--text-secondary)', maxWidth: '900px', margin: '0 auto', fontWeight: '500' }}>
              I am a passionate and detail-oriented Web Developer with a strong foundation in modern frontend and backend technologies. I thrive on translating complex problems into clean, scalable, and visually stunning web applications. As a highly collaborative quick learner, I am actively seeking to leverage my technical expertise in a dynamic environment where I can contribute to impactful digital products and grow alongside a forward-thinking engineering team.
            </p>
          </motion.div>
        </motion.section>

        {/* Education Section */}
        <motion.section
          className={styles.section} id="education"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="section-title">Education <span className="gradient-text">Journey</span></motion.h2>
          <motion.div variants={fadeInUp} className={styles.grid3}>

            <motion.div whileHover={{ y: -10 }} className="glass-card" style={{ position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.1, color: 'var(--accent-cyan)' }}>
                <GraduationCap size={120} />
              </div>
              <div className={styles.skillIconBox} style={{ background: 'var(--accent-cyan)', width: '40px', height: '40px', marginBottom: '1.5rem' }}>
                <GraduationCap size={20} />
              </div>
              <h3 className={styles.cardTitle} style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Bachelor of Computer Application</h3>
              <p className={styles.cardSubtitle} style={{ marginBottom: '1rem', fontWeight: '600' }}>ITM College • RMPSU</p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <div className={styles.gradeBox}>
                  <span style={{ color: 'var(--accent-cyan)' }}>Score:</span> 70%
                </div>
                <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Calendar size={14} /> 2022 - 2025</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MapPin size={14} /> Aligarh, UP</span>
                </div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -10 }} className="glass-card" style={{ position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.1, color: 'var(--accent-purple)' }}>
                <GraduationCap size={120} />
              </div>
              <div className={styles.skillIconBox} style={{ background: 'var(--accent-purple)', width: '40px', height: '40px', marginBottom: '1.5rem' }}>
                <GraduationCap size={20} />
              </div>
              <h3 className={styles.cardTitle} style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Intermediate (12th)</h3>
              <p className={styles.cardSubtitle} style={{ marginBottom: '1rem', fontWeight: '600' }}>Vishwa Karma Inter College</p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <div className={styles.gradeBox}>
                  <span style={{ color: 'var(--accent-purple)' }}>Score:</span> 73%
                </div>
                <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Calendar size={14} /> 2021 - 2022</span>
                </div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -10 }} className="glass-card" style={{ position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.1, color: '#10b981' }}>
                <GraduationCap size={120} />
              </div>
              <div className={styles.skillIconBox} style={{ background: 'linear-gradient(135deg, #10b981, #059669)', width: '40px', height: '40px', marginBottom: '1.5rem' }}>
                <GraduationCap size={20} />
              </div>
              <h3 className={styles.cardTitle} style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>High School (10th)</h3>
              <p className={styles.cardSubtitle} style={{ marginBottom: '1rem', fontWeight: '600' }}>Vishwa Karma Inter College</p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <div className={styles.gradeBox}>
                  <span style={{ color: '#10b981' }}>Score:</span> 78%
                </div>
                <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Calendar size={14} /> 2019 - 2020</span>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </motion.section>

        {/* Skills Section */}
        <motion.section
          className={styles.section} id="skills"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="section-title">Technical <span className="gradient-text">Expertise</span></motion.h2>
          <motion.div variants={fadeInUp} className={styles.grid2}>

            {/* Frontend Card */}
            <motion.div className={styles.skillCategoryCard}>
              <div className={styles.skillHeader}>
                <div className={styles.skillIconBox} style={{ background: 'var(--accent-cyan)' }}>
                  <Layout size={24} />
                </div>
                <h3>Frontend Development</h3>
              </div>
              <div className={styles.skillGrid}>
                {frontendSkills.map(skill => (
                  <span key={skill.name} className={styles.skillItem}>
                    <i className={`devicon-${skill.icon} colored`}></i> {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Backend Card */}
            <motion.div className={styles.skillCategoryCard}>
              <div className={styles.skillHeader}>
                <div className={styles.skillIconBox} style={{ background: 'var(--accent-purple)' }}>
                  <Code2 size={24} />
                </div>
                <h3>Backend Development</h3>
              </div>
              <div className={styles.skillGrid}>
                {backendSkills.map(skill => (
                  <span key={skill.name} className={styles.skillItem}>
                    <i className={`devicon-${skill.icon} colored`}></i> {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Database Card */}
            <motion.div className={styles.skillCategoryCard}>
              <div className={styles.skillHeader}>
                <div className={styles.skillIconBox} style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                  <Database size={24} />
                </div>
                <h3>Database</h3>
              </div>
              <div className={styles.skillGrid}>
                {databaseSkills.map(skill => (
                  <span key={skill.name} className={styles.skillItem}>
                    <i className={`devicon-${skill.icon} colored`}></i> {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Tools Card */}
            <motion.div className={styles.skillCategoryCard}>
              <div className={styles.skillHeader}>
                <div className={styles.skillIconBox} style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
                  <Terminal size={24} />
                </div>
                <h3>Programming & Tools</h3>
              </div>
              <div className={styles.skillGrid}>
                {toolsSkills.map(skill => (
                  <span key={skill.name} className={styles.skillItem}>
                    <i className={`devicon-${skill.icon} colored`}></i> {skill.name}
                  </span>
                ))}
                <span className={styles.skillItem}>
                  <i className={`devicon-windows8-original colored`}></i> MS Office
                </span>
              </div>
            </motion.div>

          </motion.div>
        </motion.section>

        {/* Experience Section */}
        <motion.section
          className={styles.section} id="experience"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="section-title">Professional <span className="gradient-text">Experience</span></motion.h2>

          <div className={styles.timeline}>
            <motion.div variants={fadeInUp} className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className="glass-card" style={{ padding: '2rem', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <h3 className={styles.cardTitle} style={{ marginBottom: '0.25rem' }}>Web Development Intern</h3>
                    <p className={styles.cardSubtitle} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <MapPin size={16} /> Abhyas India, Hyderabad
                    </p>
                  </div>
                  <div className={styles.dateBadge}>
                    <Calendar size={14} style={{ display: 'inline', marginRight: '6px' }} />
                    2023 - Present
                  </div>
                </div>
                <p className={styles.cardText}>
                  As a Web Development Intern, I gained hands-on experience in designing, developing, and maintaining web applications.
                  Worked collaboratively with cross-functional teams to deliver high-quality web solutions.
                </p>
                <div className={styles.tagList} style={{ marginTop: '1rem' }}>
                  {['Web Development', 'UI/UX', 'Collaboration'].map(tag => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Projects Section */}
        <motion.section
          className={styles.section} id="projects"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="section-title">Featured <span className="gradient-text">Projects</span></motion.h2>
          <motion.div variants={fadeInUp} className={styles.grid2}>

            {/* Project 1 */}
            <motion.div whileHover={{ y: -10 }} className="glass-card">
              <div className={styles.projectImageWrapper}>
                <Image
                  src="/car_rental.png"
                  alt="Online Car Rental Dashboard"
                  width={600}
                  height={300}
                  className={styles.projectImage}
                />
              </div>
              <h3 className={styles.cardTitle}>Online Car Rental System</h3>
              <p className={styles.cardText}>
                Developed a comprehensive web-based car rental application allowing users to browse, book, and manage vehicle rentals online seamlessly.
              </p>
              <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                <li>Implemented user authentication, booking system, payment integration, and admin dashboard.</li>
                <li>Focused on performance optimization and secure transaction handling.</li>
              </ul>
              <div className={styles.techStackBox}>
                <div className={styles.techStackTitle}>Tech Stack</div>
                <div className={styles.tagList}>
                  {[
                    { name: 'HTML5', icon: 'html5' },
                    { name: 'CSS3', icon: 'css3' },
                    { name: 'ReactJS', icon: 'react' },
                    { name: 'NodeJS', icon: 'nodejs' },
                    { name: 'MySQL', icon: 'mysql' }
                  ].map(tag => (
                    <span key={tag.name} className={styles.tag}>
                      <i className={`devicon-${tag.icon}-plain colored`}></i> {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Project 2 */}
            <motion.div whileHover={{ y: -10 }} className="glass-card">
              <div className={styles.projectImageWrapper}>
                <Image
                  src="/todo_app.png"
                  alt="To-Do List Dashboard"
                  width={600}
                  height={300}
                  className={styles.projectImage}
                />
              </div>
              <h3 className={styles.cardTitle}>To-Do List</h3>
              <p className={styles.cardText}>
                A highly responsive task management application designed to boost productivity.
              </p>
              <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                <li>Users can add, edit, delete, and mark tasks with ease.</li>
                <li>Designed an intuitive and fully responsive UI using Bootstrap.</li>
              </ul>

              <div className={styles.techStackBox}>
                <div className={styles.techStackTitle}>Tech Stack</div>
                <div className={styles.tagList}>
                  {[
                    { name: 'HTML5', icon: 'html5' },
                    { name: 'CSS3', icon: 'css3' },
                    { name: 'JavaScript', icon: 'javascript' },
                    { name: 'Bootstrap', icon: 'bootstrap' },
                    { name: 'MySQL', icon: 'mysql' }
                  ].map(tag => (
                    <span key={tag.name} className={styles.tag}>
                      <i className={`devicon-${tag.icon}-plain colored`}></i> {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

          </motion.div>
          <motion.div variants={fadeInUp} className={styles.grid2} style={{ marginTop: '2rem' }}>

            {/* Project 3 */}
            <motion.div whileHover={{ y: -10 }} className="glass-card">
              <div className={styles.projectImageWrapper}>
                <Image
                  src="/hospital.png"
                  alt="Hospital Management System Dashboard"
                  width={600}
                  height={300}
                  className={styles.projectImage}
                />
              </div>
              <h3 className={styles.cardTitle}>Hospital Management System</h3>
              <p className={styles.cardText}>
                A comprehensive clinical software interface featuring modules for Inventory, Electronic Medical Records (EMR), Inpatient (IP) Management, and Outpatient (OPD) Management.
              </p>
              <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                <li>Streamlines hospital operations by centralizing patient data, doctor schedules, and appointment calendars.</li>
                <li>Designed a clean, modern medical aesthetic focused on usability for healthcare professionals.</li>
              </ul>

              <div className={styles.techStackBox}>
                <div className={styles.techStackTitle}>Tech Stack</div>
                <div className={styles.tagList}>
                  {[
                    { name: 'ReactJS', icon: 'react-original' },
                    { name: 'NodeJS', icon: 'nodejs-plain' },
                    { name: 'MySQL', icon: 'mysql-plain' },
                    { name: 'CSS3', icon: 'css3-plain' }
                  ].map(tag => (
                    <span key={tag.name} className={styles.tag}>
                      <i className={`devicon-${tag.icon} colored`}></i> {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Project 4 */}
            <motion.div whileHover={{ y: -10 }} className="glass-card">
              <div className={styles.projectImageWrapper}>
                <Image
                  src="/restaurant.png"
                  alt="Restaurant Management System Dashboard"
                  width={600}
                  height={300}
                  className={styles.projectImage}
                />
              </div>
              <h3 className={styles.cardTitle}>Restaurant Management System</h3>
              <p className={styles.cardText}>
                A modern Point of Sale (POS) and restaurant management dashboard built to optimize table service and streamline order ticketing.
              </p>
              <ul style={{ marginLeft: '1.5rem', marginTop: '1rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                <li>Features a grid-based food item catalog, live order ticket tracking, and an intuitive dark-mode sidebar.</li>
                <li>Built a robust backend to handle real-time inventory and sales tracking.</li>
              </ul>

              <div className={styles.techStackBox}>
                <div className={styles.techStackTitle}>Tech Stack</div>
                <div className={styles.tagList}>
                  {[
                    { name: 'Java Swing', icon: 'java-plain' },
                    { name: 'MySQL', icon: 'mysql-plain' },
                    { name: 'Bootstrap', icon: 'bootstrap-plain' }
                  ].map(tag => (
                    <span key={tag.name} className={styles.tag}>
                      <i className={`devicon-${tag.icon} colored`}></i> {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

          </motion.div>
        </motion.section>

      </div>

      {/* Footer / Contact */}
      <motion.footer
        className={styles.footer} id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className={styles.container}>
          <motion.div variants={fadeInUp} className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
            {/* Subtle glow inside the card */}
            <div style={{ position: 'absolute', top: '-50px', left: '50%', transform: 'translateX(-50%)', width: '200px', height: '200px', background: 'var(--accent-cyan)', filter: 'blur(80px)', opacity: 0.15, zIndex: 0 }}></div>

            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 className="section-title" style={{ marginBottom: '1rem' }}>Let's <span className="gradient-text">Connect</span></h2>
              <p className={styles.subtitle} style={{ margin: '0 auto 2.5rem', maxWidth: '600px' }}>
                Currently open for new opportunities. Whether you have a question or just want to say hi, feel free to reach out!
              </p>

              <div className={styles.socialLinks} style={{ justifyContent: 'center', marginBottom: '2.5rem' }}>
                <motion.a whileHover={{ scale: 1.1, y: -5 }} whileTap={{ scale: 0.9 }} href="mailto:mansinaresh49@gmail.com" className={styles.socialIcon} title="Email Me">
                  <Mail size={24} color="currentColor" />
                </motion.a>
                <motion.a whileHover={{ scale: 1.1, y: -5 }} whileTap={{ scale: 0.9 }} href="https://linkedin.com/in/mansi-sharma-2515a1299" target="_blank" rel="noreferrer" className={styles.socialIcon} title="LinkedIn">
                  <LinkedinIcon size={24} color="currentColor" />
                </motion.a>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem' }}>
                <p style={{ color: 'var(--text-primary)', fontSize: '1.05rem', fontWeight: '500' }}>
                  <MapPin size={18} style={{ display: 'inline', marginRight: '8px', color: 'var(--accent-cyan)' }} /> Noida, UP
                </p>
                <p style={{ color: 'var(--text-primary)', fontSize: '1.05rem', fontWeight: '500' }}>
                  <Mail size={18} style={{ display: 'inline', marginRight: '8px', color: 'var(--accent-cyan)' }} /> +91-9675923358
                </p>
              </div>
            </div>
          </motion.div>

          <div style={{ maxWidth: '800px', margin: '3rem auto 0', textAlign: 'center' }}>
            <div style={{ width: '100%', height: '1px', background: 'var(--glass-border)', margin: '0 0 1.5rem' }}></div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              &copy; {new Date().getFullYear()} Mansi Sharma. Designed & Built with ❤️
            </p>
          </div>
        </div>
      </motion.footer>
    </main>
  );
}
