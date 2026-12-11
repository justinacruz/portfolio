import React, { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Braces, Check,
  Code2, Coffee, Command, Cpu, Database, Eye, GraduationCap,
  HeartPulse, Layers3, Mail, MapPin, Menu, MessageCircle, Monitor,
  MousePointer2, Phone, Send, Sparkles, Terminal, X,
} from 'lucide-react';

const navigation = [
  ['Home', 'home'], ['About', 'about'], ['Education', 'education'],
  ['Skills', 'skills'], ['Projects', 'projects'], ['Strengths', 'strengths'],
  ['Contact', 'contact'],
];

const skillGroups = [
  { title: 'Programming languages', icon: Code2, items: ['Python', 'Java', 'JavaScript'] },
  { title: 'Web technologies', icon: Monitor, items: ['HTML5', 'CSS3', 'Responsive Web Design', 'Front-End Web Development'] },
  { title: 'Other technical skills', icon: Cpu, items: ['Data Handling', 'Operating Systems', 'Software Development Fundamentals', 'Basic Debugging & Testing', 'Problem Solving', 'Logical Programming'] },
  { title: 'Tools', icon: Terminal, items: ['Visual Studio Code', 'IDLE Python', 'MS Office'] },
];

const strengths = [
  'Strong understanding of Python programming concepts.',
  'Good knowledge of object-oriented programming.',
  'Ability to develop responsive web pages using HTML and CSS.',
  'Familiarity with JavaScript fundamentals.',
  'Knowledge of data handling techniques.',
  'Ability to learn new technologies quickly.',
  'Strong analytical and logical thinking abilities.',
];

const softSkills = [
  'Excellent Communication Skills', 'Team Collaboration', 'Problem Solving',
  'Critical Thinking', 'Analytical Thinking', 'Time Management',
  'Leadership Qualities', 'Adaptability', 'Quick Learning Ability',
  'Self-Motivation', 'Decision Making', 'Attention to Detail',
  'Interpersonal Skills', 'Organizational Skills', 'Positive Attitude',
];

const interests = [
  'Python Programming', 'Software Development', 'Web Development',
  'Learning New Technologies', 'Coding Challenges', 'UI/UX Design',
  'Problem Solving', 'Reading Technical Articles',
  'Exploring Emerging Technologies', 'Team-Based Projects',
  'Continuous Learning and Skill Development',
];

function SectionHeading({ eyebrow, title, detail, centered = false }) {
  return (
    <div className={`section-heading reveal${centered ? ' centered' : ''}`}>
      <span className="eyebrow"><span />{eyebrow}</span>
      <h2>{title}</h2>
      {detail && <p>{detail}</p>}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-40% 0px -50% 0px' });
    navigation.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand" href="#home" aria-label="Justina Cruz home">
          <span className="brand-mark">JC</span>
          <span className="brand-name">justina<span>.dev</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let’s connect <ArrowUpRight size={15} /></a>
        </nav>
      </div>
    </header>
  );
}

function CodeVisual() {
  return (
    <div className="hero-art reveal" aria-label="Abstract code editor illustration">
      <div className="art-glow" />
      <div className="orbit orbit-one" /><div className="orbit orbit-two" />
      <div className="code-window">
        <div className="window-top">
          <div className="window-dots"><i /><i /><i /></div>
          <span><Braces size={13} /> justina.py</span>
          <span className="window-menu">···</span>
        </div>
        <div className="code-body">
          <div className="code-line"><b>01</b><span><em>class</em> <strong>Developer</strong>:</span></div>
          <div className="code-line"><b>02</b><span className="indent"><em>def</em> <strong>build</strong>(self):</span></div>
          <div className="code-line"><b>03</b><span className="indent-two">ideas = <i>"curiosity"</i></span></div>
          <div className="code-line"><b>04</b><span className="indent-two">skills = [<i>"Python"</i>,</span></div>
          <div className="code-line"><b>05</b><span className="indent-three"><i>"Web"</i>, <i>"Java"</i>]</span></div>
          <div className="code-line"><b>06</b><span className="indent-two"><em>return</em> meaningful_work</span></div>
          <div className="code-line"><b>07</b><span /></div>
          <div className="code-line"><b>08</b><span><span className="comment"># always learning ✦</span></span></div>
        </div>
        <div className="window-footer"><span><span className="status-dot" /> Python 3</span><span>UTF-8</span></div>
      </div>
      <div className="float-card float-python"><span className="float-icon">Py</span><span>Python<small>Building with purpose</small></span></div>
      <div className="float-card float-web"><span className="web-icon"><Layers3 size={17} /></span><span>Web development<small>Responsive by design</small></span></div>
      <div className="art-caption"><span className="caption-line" /> A little creativity, a lot of code</div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy reveal">
        <div className="availability"><span /> OPEN TO OPPORTUNITIES</div>
        <p className="hero-intro">Hello, I’m</p>
        <h1>Justina <span>Cruz</span><span className="hero-period">.</span></h1>
        <h2>Computer Science Graduate <span>·</span> Aspiring Software Developer <span>·</span> Python &amp; Web Development Enthusiast</h2>
        <p className="hero-description">Motivated and enthusiastic Computer Science graduate passionate about creating efficient, user-friendly applications that solve real-world problems. I enjoy programming, web development, problem-solving, and learning new technologies.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
          <a className="button button-secondary" href="#contact">Contact me <ArrowUpRight size={16} /></a>
        </div>
        <div className="hero-meta"><span><MapPin size={14} /> Bengaluru, India</span><span className="meta-divider" /><span><span className="meta-pulse" /> Currently learning &amp; growing</span></div>
      </div>
      <CodeVisual />
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
    </section>
  );
}

function About() {
  const highlights = [
    { icon: GraduationCap, label: 'Computer Science', sub: 'Graduate' },
    { icon: Braces, label: 'Python', sub: 'Programming' },
    { icon: Monitor, label: 'Web', sub: 'Development' },
    { icon: MousePointer2, label: 'Problem', sub: 'Solving' },
  ];
  return (
    <section className="section section-about" id="about">
      <div className="section-shell">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious by nature.<br /><span>Developer by choice.</span></>} />
        <div className="about-grid">
          <div className="about-copy reveal">
            <span className="about-index">01 <span>/ ABOUT</span></span>
            <p>Motivated and enthusiastic Diploma graduate in Computer Science with a strong foundation in Python programming, Java, web development, and software development principles. Passionate about designing and developing efficient, user-friendly applications that solve real-world problems.</p>
            <p>Skilled in writing clean, maintainable code, handling data, and creating responsive web interfaces using HTML, CSS, and JavaScript. A quick learner with excellent analytical, communication, and teamwork skills.</p>
            <a href="#education" className="text-link">A little more about my journey <ArrowDownRight size={16} /></a>
          </div>
          <div className="highlight-grid">
            {highlights.map(({ icon: Icon, label, sub }, index) => (
              <article className={`highlight-card reveal delay-${index + 1}`} key={label}>
                <span className="highlight-icon"><Icon size={20} /></span>
                <h3>{label}</h3><p>{sub}</p>
                <span className="card-arrow"><ArrowUpRight size={15} /></span>
              </article>
            ))}
          </div>
        </div>
        <div className="about-note reveal"><Sparkles size={16} /><span>I believe good software starts with empathy—and gets better with every question asked.</span></div>
      </div>
    </section>
  );
}

function Education() {
  const education = [
    { year: '2026', level: 'DIPLOMA', institution: 'Anjuman-E-Islam Polytechnic College', degree: 'Diploma in Computer Science', board: 'Karnataka Board University', score: '7.58', scoreLabel: 'CGPA', icon: GraduationCap },
    { year: '2022', level: 'SECONDARY SCHOOL', institution: 'Loyola Convent School', degree: 'Secondary School (10th Standard)', board: 'Karnataka Secondary Education Examination Board (KSEEB)', score: '79%', scoreLabel: 'PERCENTAGE', icon: Layers3 },
  ];
  return (
    <section className="section section-education" id="education">
      <div className="section-shell">
        <SectionHeading eyebrow="THE LEARNING YEARS" title={<>Built on a strong <span>foundation.</span></>} detail="Every step has been a chance to learn something new." />
        <div className="education-list">
          {education.map(({ year, level, institution, degree, board, score, scoreLabel, icon: Icon }, index) => (
            <article className={`education-card reveal delay-${index + 1}`} key={institution}>
              <div className="education-rail"><span>{year}</span><i /></div>
              <div className="education-content">
                <div className="education-top"><span className="education-level">{level}</span><span className="education-icon"><Icon size={19} /></span></div>
                <h3>{institution}</h3>
                <p className="degree">{degree}</p>
                <p className="board">{board}</p>
              </div>
              <div className="education-score"><strong>{score}</strong><span>{scoreLabel}</span></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-skills" id="skills">
      <div className="section-shell">
        <SectionHeading eyebrow="MY TOOLKIT" title={<>The tools I use to <span>make things work.</span></>} detail="A growing set of practical skills, built one project and one problem at a time." />
        <div className="skills-grid">
          {skillGroups.map(({ title, icon: Icon, items }, index) => (
            <article className={`skill-card reveal delay-${index + 1}`} key={title}>
              <div className="skill-card-heading"><span className="skill-icon"><Icon size={19} /></span><span className="skill-count">0{index + 1}</span></div>
              <h3>{title}</h3>
              <div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Project() {
  const features = [
    'Designed and developed the application using Python and web technologies.',
    'Created a responsive and user-friendly interface for better accessibility.',
    'Implemented an emergency alert feature to notify caregivers quickly.',
    'Applied modular programming concepts for better maintainability.',
    'Performed testing and debugging to improve application reliability.',
    'Focused on improving user experience through a simple navigation system.',
    'Enhanced application performance by optimizing the code structure.',
    'Followed software development best practices throughout the project lifecycle.',
  ];
  return (
    <section className="section section-projects" id="projects">
      <div className="section-shell">
        <SectionHeading eyebrow="SELECTED WORK" title={<>A project with <span>purpose.</span></>} detail="Thoughtful technology can make a meaningful difference in everyday life." />
        <article className="project-card reveal">
          <div className="project-art">
            <div className="project-art-grid" />
            <div className="project-orb"><HeartPulse size={62} strokeWidth={1.2} /></div>
            <div className="project-ring ring-a" /><div className="project-ring ring-b" />
            <div className="alert-chip"><span className="alert-pulse" /><span>EMERGENCY ALERT<small>Caregiver notification</small></span><ArrowUpRight size={16} /></div>
            <div className="care-chip"><span><HeartPulse size={16} /></span> Care comes first</div>
            <span className="project-art-caption">ACCESSIBILITY · SAFETY · CARE</span>
          </div>
          <div className="project-info">
            <div className="project-kicker"><span>FEATURED PROJECT</span><span>01 / 01</span></div>
            <h3>Elderly Care and<br /><span>Emergency Alert System</span></h3>
            <p className="project-description">Developed an application to improve the safety and well-being of elderly individuals by providing a quick emergency alert system. The application focuses on enabling immediate communication with caregivers during emergencies while offering a simple and accessible interface.</p>
            <div className="tech-stack"><span>Python</span><span>HTML</span><span>CSS</span><span>JavaScript</span></div>
            <div className="project-features">
              <h4><Check size={15} /> WHAT I WORKED ON</h4>
              <ul>{features.map((feature) => <li key={feature}><span />{feature}</li>)}</ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function Strengths() {
  const icons = [Braces, Layers3, Monitor, Code2, Database, Sparkles, Eye];
  return (
    <section className="section section-strengths" id="strengths">
      <div className="section-shell">
        <SectionHeading eyebrow="WHAT I BRING" title={<>A thoughtful approach to <span>every challenge.</span></>} detail="Technical foundations, a collaborative mindset, and the curiosity to keep improving." />
        <div className="strength-grid">
          {strengths.map((strength, index) => {
            const Icon = icons[index];
            return <article className={`strength-card reveal delay-${(index % 4) + 1}`} key={strength}><span className="strength-number">0{index + 1}</span><span className="strength-icon"><Icon size={19} /></span><p>{strength}</p><ArrowUpRight className="strength-arrow" size={15} /></article>;
          })}
        </div>
        <div className="soft-skills reveal">
          <div className="soft-heading"><span className="soft-heading-icon"><MessageCircle size={18} /></span><div><h3>And, how I work with people</h3><p>Soft skills that shape the way I work and grow.</p></div></div>
          <div className="soft-tags">{softSkills.map((skill) => <span key={skill}><i />{skill}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

function BeyondCode() {
  return (
    <section className="section section-beyond">
      <div className="section-shell beyond-grid">
        <div className="beyond-intro reveal">
          <SectionHeading eyebrow="BEYOND THE CODE" title={<>A few things that <span>keep me curious.</span></>} detail="Languages, interests, and the little things that keep the learning going." />
          <div className="language-card"><div className="language-title"><MessageCircle size={17} /><h3>Languages</h3></div><div className="language-tags"><span>English</span><span>Kannada</span><span>Hindi</span><span>Tamil</span></div></div>
        </div>
        <div className="interest-card reveal">
          <div className="interest-heading"><span className="interest-icon"><Coffee size={18} /></span><div><h3>Things I’m into</h3><p>Always something new to explore.</p></div></div>
          <div className="interest-tags">{interests.map((interest, index) => <span key={interest} className={index === 0 ? 'interest-featured' : ''}>{interest}</span>)}</div>
          <div className="interest-foot"><span>STAY CURIOUS</span><Sparkles size={15} /></div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [feedback, setFeedback] = useState('');
  const [sending, setSending] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent(data.get('subject').trim());
    const body = encodeURIComponent(`Hello Justina,\n\n${data.get('message').trim()}\n\nFrom: ${data.get('name').trim()}\nEmail: ${data.get('email').trim()}`);
    setSending(true);
    setFeedback('Your email draft is ready. Send it from your email app to get in touch.');
    window.location.href = `mailto:justinacruzj@gmail.com?subject=${subject}&body=${body}`;
    window.setTimeout(() => setSending(false), 700);
  }

  return (
    <section className="section section-contact" id="contact">
      <div className="section-shell">
        <SectionHeading eyebrow="LET’S TALK" title={<>Have a good idea?<br /><span>Let’s make it happen.</span></>} detail="I’m always happy to connect, learn, and talk about what’s next." />
        <div className="contact-grid">
          <div className="contact-details reveal">
            <h3>Get in touch</h3><p>Whether you have an opportunity, a question, or just want to say hello, my inbox is open.</p>
            <a className="contact-link" href="mailto:justinacruzj@gmail.com"><span className="contact-link-icon"><Mail size={18} /></span><span><small>EMAIL ME</small>justinacruzj@gmail.com</span><ArrowUpRight size={16} /></a>
            <a className="contact-link" href="tel:+918217776408"><span className="contact-link-icon"><Phone size={18} /></span><span><small>CALL ME</small>+91 8217776408</span><ArrowUpRight size={16} /></a>
            <div className="contact-link location-link"><span className="contact-link-icon"><MapPin size={18} /></span><span><small>BASED IN</small>Bengaluru, Karnataka</span></div>
            <div className="contact-note"><span className="contact-note-dot" /><span>Open to new opportunities and meaningful collaborations.</span></div>
          </div>
          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="form-top"><div><h3>Send a message</h3><p>I’ll get back to you as soon as I can.</p></div><span className="form-icon"><Send size={17} /></span></div>
            <div className="form-row">
              <label>Your name<input name="name" type="text" placeholder="Jane Smith" autoComplete="name" required maxLength="100" /></label>
              <label>Your email<input name="email" type="email" placeholder="jane@example.com" autoComplete="email" required maxLength="254" /></label>
            </div>
            <label>Subject<input name="subject" type="text" placeholder="What would you like to discuss?" required maxLength="150" /></label>
            <label>Message<textarea name="message" rows="4" placeholder="Tell me a little about it..." required maxLength="3000" /></label>
            <button className="button button-primary form-submit" type="submit" disabled={sending}>{sending ? 'Opening email app…' : 'Send message'} <ArrowRight size={17} /></button>
            {feedback && <p className="form-feedback" role="status"><Check size={15} />{feedback}</p>}
            <p className="form-privacy"><Command size={13} /> Your message opens in your email app to send.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main section-shell">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">JC</span><span className="brand-name">justina<span>.dev</span></span></a>
        <p>Designed &amp; Built by Justina Cruz</p>
        <a className="back-top" href="#home">Back to top <ArrowUpRight size={15} /></a>
      </div>
      <div className="footer-bottom section-shell">
        <span>© {new Date().getFullYear()} Justina Cruz. All rights reserved.</span>
        <nav aria-label="Footer navigation">{navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <span className="footer-made"><span /> Built with curiosity</span>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Project />
        <Strengths />
        <BeyondCode />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
