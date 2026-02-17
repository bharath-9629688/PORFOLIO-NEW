import React, { useEffect, useState, useRef } from "react";
import "../App.css"; // Base styles

export default function Portfolio() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.body.className = savedTheme;
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.body.className = newTheme;
    localStorage.setItem('theme', newTheme);
  };
  const placeholder =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">' +
        '<rect width="100%" height="100%" fill="#071126"/>' +
        '<text x="50%" y="50%" fill="#60a5fa" font-size="160" font-family="Inter, Arial, sans-serif" dominant-baseline="middle" text-anchor="middle">B</text>' +
        "</svg>"
    );

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            const items = entry.target.querySelectorAll(".stagger-item");
            items.forEach((it, i) =>
              setTimeout(() => it.classList.add("visible"), i * 90)
            );
          }
        });
      },
      { threshold: 0.12 }
    );

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );

    document
      .querySelectorAll(".reveal")
      .forEach((el) => revealObserver.observe(el));
    document
      .querySelectorAll("section[id]")
      .forEach((s) => spyObserver.observe(s));

    return () => {
      revealObserver.disconnect();
      spyObserver.disconnect();
    };
  }, []);

  const [active, setActive] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Auto-hide header on scroll: hide when scrolling down, show when scrolling up
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY || window.pageYOffset;
      // hide header when scrolling down past 80px, show when scrolling up
      if (currentY > lastScrollY.current && currentY > 80) {
        setIsHeaderHidden(true);
        // close mobile menu if open while hiding header
        if (isMenuOpen) setIsMenuOpen(false);
      } else {
        setIsHeaderHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMenuOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-white">
      {/* Navbar */}
      <header
        className={`sticky top-0 z-30 backdrop-blur-sm bg-black/30 border-b border-white/6 transform transition-transform duration-300 ${
          isHeaderHidden ? "-translate-y-full pointer-events-none" : "translate-y-0"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between py-3 px-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center font-bold">
              B
            </div>
            <div>
              <h1 className="text-base font-semibold">Bharath</h1>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-[#cbd5e1]">
            <a
              href="#about"
              className={`hover:text-white transition ${
                active === "about" ? "nav-active" : ""
              }`}
            >
              About
            </a>
            <a
              href="#skills"
              className={`hover:text-white transition ${
                active === "skills" ? "nav-active" : ""
              }`}
            >
              Skills
            </a>
            <a
              href="#projects"
              className={`hover:text-white transition ${
                active === "projects" ? "nav-active" : ""
              }`}
            >
              Projects
            </a>
            <a
              href="#contact"
              className={`hover:text-white transition ${
                active === "contact" ? "nav-active" : ""
              }`}
            >
              Contact
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/bharath-reo"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-md bg-white/10 hover:bg-white/20 transition-colors text-[#cbd5e1] hover:text-[#0077b5]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-md bg-white/10 hover:bg-white/20 transition-colors"
            >
              {theme === 'dark' ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" />
                </svg>
              )}
            </button>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="github"
              className="text-[#cbd5e1] hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 .5a12 12 0 00-3.8 23.4c.6.1.8-.2.8-.5v-2c-3.3.7-4-1.6-4-1.6-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1 1.6-.8 1.9-1.3.2-.7.6-1.1 1.1-1.4-2.6-.3-5.3-1.3-5.3-5.7 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 .9a10 10 0 015.5 0c2.1-1.2 3-.9 3-.9.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.4-2.7 5.4-5.3 5.7.6.5 1 1.3 1 2.6v3.9c0 .3.2.6.8.5A12 12 0 0012 .5z" />
              </svg>
            </a>
            <a
              href="/Resume.pdf"
              download="Resume.pdf"
              className="inline-block bg-white/6 text-white px-4 py-2 rounded-md text-sm hover:bg-white/10 transition"
            >
              Resume
            </a>
          </div>

          <div className="md:hidden">
            <button
              aria-label="menu"
              className="p-2 rounded-md bg-white/20 hover:bg-white/30 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                viewBox="0 0 256 256"
              >
                <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-sm border-b border-white/6">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4 text-sm text-[#cbd5e1]">
              <a
                href="#about"
                className={`hover:text-white transition ${
                  active === "about" ? "nav-active" : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
              <a
                href="#skills"
                className={`hover:text-white transition ${
                  active === "skills" ? "nav-active" : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Skills
              </a>
              <a
                href="#projects"
                className={`hover:text-white transition ${
                  active === "projects" ? "nav-active" : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Projects
              </a>
              <a
                href="#contact"
                className={`hover:text-white transition ${
                  active === "contact" ? "nav-active" : ""
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
              <div className="flex items-center gap-3 pt-2 border-t border-white/6">
                <a
                  href="https://www.linkedin.com/in/bharath-reo"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#cbd5e1] hover:text-[#0077b5] transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#cbd5e1] hover:text-white transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  GitHub
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Scroll Indicator */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <a href="#about" className="flex flex-col items-center text-[#cbd5e1] hover:text-white transition">
          <span className="text-xs mb-2">Scroll</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            viewBox="0 0 24 24"
            className="animate-pulse"
          >
            <path d="M12 16a1 1 0 0 1-.707-.293l-4-4a1 1 0 1 1 1.414-1.414L12 13.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4A1 1 0 0 1 12 16zm0-6a1 1 0 0 1-.707-.293l-4-4a1 1 0 1 1 1.414-1.414L12 7.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4A1 1 0 0 1 12 10z"/>
            <path d="M12 22a1 1 0 0 1-.707-.293l-4-4a1 1 0 1 1 1.414-1.414L12 19.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4A1 1 0 0 1 12 22z"/>
          </svg>
        </a>
      </div>

      {/* MAIN */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="flex flex-col items-center gap-6 text-center">
          <div className="hero-frame">
            <img
              src="/bharath.png"
              alt="Bharath profile"
              loading="lazy"
              className="h-48 w-48 rounded-full object-cover shadow-xl transform transition hover:scale-105"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = placeholder;
              }}
            />

            <div className="max-w-3xl fade-in">
              <h2 className="hero-title text-4xl sm:text-5xl leading-tight">
                Hi, I'm Bharath — I build web apps that solve real problems.
              </h2>
              <p className="hero-subtitle mt-4 text-lg text-[#cbd5e1]">
                I'm a BE Computer Science student and software developer who
                enjoys building scalable frontend applications using React and
                modern web technologies.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <a
                  href="#projects"
                  className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-5 rounded-lg"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="inline-block border border-[#2b3440] text-[#cbd5e1] py-3 px-5 rounded-lg"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="mt-12 reveal">
          <div className="relative max-w-4xl mx-auto">
            <div
              className="absolute -left-1 top-4 bottom-4 w-1 rounded-l-lg bg-gradient-to-b from-blue-400 to-indigo-600 hidden sm:block"
              aria-hidden="true"
            ></div>

            <div className="p-6 pl-8 sm:pl-10 rounded-xl bg-gradient-to-br from-[#071018] to-[#06101a] border border-white/6 shadow-lg">
              <div className="md:flex md:items-center md:gap-6">
                <div className="flex-shrink-0 mb-4 md:mb-0">
                  <img
                    src="/bharath1.png"
                    alt="Bharath"
                    className="h-32 w-32 rounded-xl object-cover border-2 border-white/6 shadow-md"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = placeholder;
                    }}
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-bold">About Me</h3>
                  <p className="mt-3 text-[#cbd5e1]">
                    I&apos;m Bharath — BE Computer Science student at Hakeem
                    College and a passionate software developer. I build
                    intuitive, accessible, and performant web applications using
                    React, Tailwind CSS, and Node.js. I enjoy problem solving,
                    learning new tools, and shipping polished user experiences.
                  </p>

                  <ul className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                    <li className="px-3 py-2 bg-white/3 rounded-md border border-white/4 text-[#e6eef8]">
                      JavaScript
                    </li>
                    <li className="px-3 py-2 bg-white/3 rounded-md border border-white/4 text-[#e6eef8]">
                      React
                    </li>
                    <li className="px-3 py-2 bg-white/3 rounded-md border border-white/4 text-[#e6eef8]">
                      Node.js
                    </li>
                    <li className="px-3 py-2 bg-white/3 rounded-md border border-white/4 text-[#e6eef8]">
                      Git & GitHub
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mt-8 reveal">
          <div className="max-w-4xl mx-auto p-6 rounded-xl bg-gradient-to-br from-[#071018] to-[#06101a] border border-white/6 shadow-md">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold">Skills</h3>
              <p className="text-sm text-[#9caaba]">
                Technologies I use regularly
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                "React",
                "JavaScript",
                "TypeScript",
                "HTML",
                "CSS",
                "Node.js",
                "Git",
                "Tailwind CSS",
              ].map((s) => (
                <div
                  key={s}
                  className="stagger-item flex items-center gap-3 px-4 py-3 rounded-lg border border-white/6 bg-white/3"
                >
                  <div className="h-8 w-8 rounded-md bg-[#0b1220] flex items-center justify-center text-sm">
                    {s[0]}
                  </div>
                  <div className="text-sm text-[#e6eef8]">{s}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-8 reveal">
          <div className="max-w-4xl mx-auto p-6 rounded-xl bg-gradient-to-br from-[#071018] to-[#06101a] border border-white/6 shadow-md">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold">Projects</h3>
              <p className="text-sm text-[#9caaba]">
                Selected work — click to view
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
              <ProjectCard
                title="E-commerce Platform"
                href="https://e-commwerce-web.vercel.app/"
                description="A full-featured e-commerce site built with React, Node.js, and Stripe payment integration."
                imageUrl="/commerce.png"
                tags={["React", "Node.js", "Stripe"]}
              />
              <ProjectCard
                title="Portfolio Website"
                description="This portfolio website built with React and Tailwind CSS to showcase my skills and projects."
                imageUrl="/porfolio.png"
                tags={["React", "Tailwind", "Vite"]}
              />
              <ProjectCard
                title="Smart Attendance Tracking System"
                description="An intelligent attendance tracking system using facial recognition and RFID, built with React, Node.js, and Supabase."
                imageUrl="/attendence.png"
                href="https://ed-attend.vercel.app"
                tags={["React", "Node.js", "Supabase"]}
              />
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-8 bg-[#071018] p-6 rounded-xl reveal">
          <h3 className="text-2xl font-bold">Contact</h3>
          <p className="mt-2 text-[#cbd5e1]">
            Want to collaborate or have a question? Send me a message.
          </p>
          <form className="mt-4 max-w-lg">
            <label className="block text-sm font-medium text-[#cbd5e1]">
              Email
            </label>
            <input
              type="email"
              placeholder="your.email@example.com"
              className="mt-2 w-full p-3 rounded-md bg-[#0b1220] border border-[#1f2a36] text-white"
            />
            <label className="block text-sm font-medium text-[#cbd5e1] mt-4">
              Message
            </label>
            <textarea
              placeholder="Hi Bharath, ..."
              className="mt-2 w-full p-3 rounded-md bg-[#0b1220] border border-[#1f2a36] text-white h-32"
            ></textarea>
            <div className="mt-4">
              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md"
              >
                Send
              </button>
            </div>
          </form>
        </section>
      </main>

      <footer className="text-center py-6 text-sm text-[#9caaba] border-t border-[#0f1724]">
        &copy; {new Date().getFullYear()} Bharath. All rights reserved.
      </footer>
    </div>
  );
}

/* ---------------- Project Card ---------------- */
function ProjectCard({ title, description, imageUrl, tags = [], href }) {
  const placeholder =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">' +
        '<rect width="100%" height="100%" fill="#071126"/>' +
        '<text x="50%" y="50%" fill="#60a5fa" font-size="160" font-family="Inter, Arial, sans-serif" dominant-baseline="middle" text-anchor="middle">B</text>' +
        "</svg>"
    );

  const content = (
    <article className="stagger-item project-card rounded-xl overflow-hidden bg-[#061018] shadow-md border border-transparent hover:border-blue-500 hover:shadow-blue-500/30 transition-all duration-300">
      <div className="h-44 overflow-hidden">
        <img
          src={imageUrl}
          alt={`${title} screenshot`}
          className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = placeholder;
          }}
        />
      </div>
      <div className="p-4">
        <h4 className="text-lg font-bold">{title}</h4>
        <p className="mt-2 text-[#cbd5e1] text-sm">{description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="project-tag bg-blue-500/10 text-blue-300 px-2 py-1 rounded text-xs border border-blue-500/20"
            >
              {t}
            </span>
          ))}
        </div>
        {href && (
          <div className="mt-4">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              View project →
            </a>
          </div>
        )}
      </div>
    </article>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block hover:opacity-95 transition"
      >
        {content}
      </a>
    );
  }

  return content;
}
