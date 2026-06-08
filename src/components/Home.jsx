import React, { useState, useEffect } from 'react';

const roles = ['Full Stack Developer','Problem Solver','UI/UX Lover'];

const Home = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
    } else if (isDeleting && displayed.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 0);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0"
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-[128px] animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/20 rounded-full blur-[128px] animate-float"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-400/10 rounded-full blur-[100px] animate-float"
          style={{ animationDelay: '4s' }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col-reverse md:flex-row items-center gap-8 md:gap-16">
        {/* Left — Text content */}
        <div className="flex-1 text-center md:text-left">
          {/* Greeting badge */}
          <div
            data-aos="fade-down"
            className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8 text-sm text-gray-400"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for opportunities
          </div>

          {/* Heading */}
          <h1 data-aos="fade-up" data-aos-delay="100" className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4 sm:mb-6">
            Hi, I&apos;m{' '}
            <span className="gradient-text">Meet</span>
          </h1>

          {/* Typewriter role */}
          <p data-aos="fade-up" data-aos-delay="200" className="text-base sm:text-xl md:text-2xl text-gray-400 mb-8 sm:mb-10 min-h-[2rem] sm:min-h-[2.25rem]">
            I&apos;m a{' '}
            <span className="text-accent-400 font-semibold border-r-2 border-accent-400 pr-1" style={{ animation: 'typewriter-blink 1s step-end infinite' }}>
              {displayed}
            </span>
          </p>

          {/* CTA Buttons */}
          <div data-aos="fade-up" data-aos-delay="300" className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4">
            <a
              href="#projects"
              className="group relative px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white overflow-hidden transition-transform duration-300 hover:scale-105"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-accent-500 to-violet-500 animate-gradient" />
              <span className="relative flex items-center gap-2">
                View Projects
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </a>

            <a
              href="#contact"
              className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-semibold text-sm sm:text-base text-gray-300 glass hover:bg-white/10 transition-all duration-300 hover:scale-105 gradient-border"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Right — Photo */}
        <div data-aos="fade-left" data-aos-delay="200" className="relative flex-shrink-0">
          {/* Glow behind photo */}
          <div className="absolute inset-0 bg-gradient-to-tr from-accent-500 to-violet-500 rounded-full blur-[60px] opacity-20 animate-float" />

          {/* Gradient ring */}
          <div className="relative w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full p-1 bg-gradient-to-tr from-accent-500 via-violet-500 to-cyan-400">
            <div className="w-full h-full rounded-full overflow-hidden bg-dark-900">
              <img
                src="/meet-photo.jpg"
                alt="Meet Patel"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
