import React from 'react';

const projects = [
  {
    title: 'Portfolio Website',
    description: 'A modern, responsive portfolio built with React and Tailwind CSS featuring smooth animations and glassmorphism design.',
    highlights: [],
    tags: ['React', 'Tailwind CSS', 'Vite'],
    link: '#',
    github: 'https://github.com/meet81',
  },
  {
    title: 'Mess Management System',
    description: 'A full-stack Hostel Mess Management System with role-based access for Admin, Staff, and Students.',
    highlights: [
      'Role-based access (Admin, Staff, Students) with JWT authentication',
      'Modules for Menu Management, Attendance Tracking, Leave & Billing',
      'Automated monthly billing & salary calculation from attendance',
      'Responsive, reusable UI components with Tailwind CSS',
      'SQL Server database for Users, Attendance, Payments, Bills & Leave',
      "https://mess-management2-eight.vercel.app"
    ],
    tags: ['React.js', 'Tailwind CSS', '.NET 8 Web API', 'SQL Server'],
    link: 'https://mess-management2-eight.vercel.app',
    github: 'https://github.com/meet81',
  },
  {
    title: 'Subcontractor Management System',
    description: 'A secure Subcontractor Management platform with JWT-based auth and role-based authorization.',
    highlights: [
      'Secure JWT authentication & role-based authorization',
      'Subcontractor Onboarding, Employee & Project Management modules',
      'Employee onboarding workflow with email invitation & password setup',
      'Training Master, Sessions & Attendance tracking modules',
      'RESTful APIs with optimized SQL Server database relationships',
    ],
    tags: ['React.js', 'Tailwind CSS', '.NET 8 Web API', 'SQL Server'],
    link: '#',
    github: 'https://github.com/meet81',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 relative">
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section header */}
        <div data-aos="fade-up" className="text-center mb-16">
          <p className="text-accent-400 font-mono text-sm tracking-widest uppercase mb-3">What I&apos;ve built</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text inline-block">Projects</h2>
        </div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map(({ title, description, highlights, tags, link, github }, i) => (
            <article
              key={title}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className="glass rounded-2xl p-5 sm:p-8 group hover:bg-white/5 transition-all duration-500 gradient-border flex flex-col"
            >
              {/* Top row — title + links */}
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-white group-hover:text-accent-400 transition-colors duration-300">
                  {title}
                </h3>
                <div className="flex gap-3 text-gray-500 shrink-0 ml-4">
                  <a href={github} className="hover:text-white transition-colors" aria-label="GitHub">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </a>
                  <a href={link} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Live demo">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed mb-4 text-sm">{description}</p>

              {/* Highlights */}
              {highlights.length > 0 && (
                <ul className="space-y-2 mb-6 flex-1">
                  {highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="text-accent-400 mt-1 shrink-0">▹</span>
                      {item.startsWith('http') ? (
                        <a href={item} target="_blank" rel="noopener noreferrer" className="text-accent-400 underline underline-offset-4 hover:text-white transition-colors break-all">
                          {item}
                        </a>
                      ) : (
                        <span>{item}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-mono rounded-full bg-accent-500/10 text-accent-400 border border-accent-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
