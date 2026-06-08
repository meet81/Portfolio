import React from 'react';

const stats = [
  { value: 'Fresher', label: 'Learning' },
  { value: '3+', label: 'Projects Built' },
  { value: '2+', label: 'Technologies' },
];

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div data-aos="fade-up" className="text-center mb-16">
          <p className="text-accent-400 font-mono text-sm tracking-widest uppercase mb-3">Get to know me</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text inline-block">About Me</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left — about card */}
          <div data-aos="fade-right" className="glass rounded-2xl p-6 sm:p-8 gradient-border">
            <p className="text-gray-300 leading-relaxed mb-6">
              I&apos;m a passionate <span className="text-accent-400 font-semibold">Full Stack Developer</span> who
              loves building responsive, user-friendly web applications with modern technologies.
              I focus on writing <span className="text-violet-400 font-semibold">clean, maintainable code</span> and
              creating interfaces that delight users.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              My journey in web development started with curiosity about how websites work and has
              evolved into a deep appreciation for React, component-driven architecture, and the
              craft of great UI/UX design.
            </p>
            <p className="text-gray-400 leading-relaxed">
              When I&apos;m not coding, I enjoy exploring new frameworks, contributing to open-source
              projects, and continuously sharpening my skills through hands-on projects.
            </p>
          </div>

          {/* Right — stats */}
          <div data-aos="fade-left" className="grid gap-4">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="glass rounded-xl p-6 flex items-center gap-6 hover:bg-white/5 transition-all duration-300 group"
              >
                <span className="text-3xl sm:text-4xl font-bold gradient-text group-hover:scale-110 transition-transform duration-300">
                  {value}
                </span>
                <span className="text-gray-400 text-lg">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
