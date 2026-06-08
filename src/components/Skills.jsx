import React from 'react';

const skills = [
  { name: 'React', level: 85, icon: '⚛️' },
  { name: 'Python', level: 70, icon: '🟨' },
  { name: 'HTML & CSS', level: 95, icon: '🎨' },
  { name: 'Tailwind CSS', level: 80, icon: '💨' },
  { name: 'Git & GitHub', level: 75, icon: '🔀' },
  { name: 'DotNet', level: 70, icon: '🟢' },
  { name: 'TypeScript', level: 55, icon: '🔷' },
  { name: 'Figma', level: 65, icon: '🖌️' },
];

const Skills = () => {
  return (
    <section id="skills" className="py-16 sm:py-24 px-4 sm:px-6 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section header */}
        <div data-aos="fade-up" className="text-center mb-16">
          <p className="text-accent-400 font-mono text-sm tracking-widest uppercase mb-3">What I work with</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text inline-block">Skills & Tools</h2>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {skills.map(({ name, level, icon }, i) => (
            <div
              key={name}
              data-aos="fade-up"
              data-aos-delay={i * 80}
              className="glass rounded-2xl p-4 sm:p-6 hover:bg-white/5 transition-all duration-500 group cursor-default"
            >
              {/* Icon */}
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {icon}
              </div>

              {/* Name */}
              <h3 className="text-white font-semibold mb-3">{name}</h3>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent-500 to-violet-500 transition-all duration-1000 ease-out"
                  style={{ width: `${level}%` }}
                />
              </div>

              {/* Percentage */}
              <p className="text-right text-xs text-gray-500 mt-2 font-mono">{level}%</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
