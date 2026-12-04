'use client';

interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
  gradient: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend Architecture',
    description: 'Building responsive, high-performance component-driven web applications with modern React frameworks and utility styling.',
    skills: ['React', 'Next.js App Router', 'TypeScript', 'Tailwind CSS', 'Shadcn UI', 'Semantic HTML5', 'CSS Grid & Flexbox'],
    // Ocean Emerald Glow
    gradient: 'from-emerald-700/50 via-teal-600/20 to-emerald-100',
  },
  {
    title: 'Systems & Logic',
    description: 'Translating complex data flows into clean, structured, and maintainable application logic and REST API integrations.',
    skills: ['State Management', 'API Integration (REST)', 'Asynchronous JS', 'Analytical Problem Solving', 'Responsive Design'],
    // Sapphire Indigo Glow
    gradient: 'from-blue-700/50 via-indigo-600/20 to-blue-100',
  },
  {
    title: 'Engineering & Tools',
    description: 'Version control, collaborative team workflows, UI/UX prototyping, deployment pipelines, and embedded low-level languages.',
    skills: ['Git & GitHub', 'Figma (UI/UX Prototyping)', 'Linux / Windows Environments', 'Vercel Deployment', 'C & VHDL'],
    // Violet Neon Glow
    gradient: 'from-violet-700/50 via-purple-600/20 to-violet-100',
  },
  {
    title: 'Quality & Standards',
    description: 'Ensuring accessible, inclusive, WCAG-compliant, and rigorously tested digital user experiences for all users.',
    skills: ['WCAG Accessibility', 'WAVE Tooling', 'Screen Reader Optimization', 'Agile / Scrum Methodologies'],
    // Hot Pink / Magenta Glow
    gradient: 'from-pink-700/50 via-rose-600/20 to-pink-100',
  },
];

export default function SkillsPage() {
  return (
    <main 
      aria-labelledby="skills-heading" 
      className="w-full min-h-screen py-16 sm:py-24 bg-purple-50 relative overflow-hidden"
    >
      {/* Background soft glow effect */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] lg:w-[800px] h-[350px] sm:h-[600px] lg:h-[800px] bg-brand/10 blur-[100px] sm:blur-[160px] rounded-full pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <header className="mb-10 sm:mb-14 text-center mt-20 md:text-left">
          {/* <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-300 text-slate-700 text-xs sm:text-sm font-medium mb-4 backdrop-blur-sm shadow-inner">
            <Code2 className="w-4 h-4 text-brand-hover" aria-hidden="true" /> 
            <span>Technical Expertise</span>
          </div> */}
          <h1 
            id="skills-heading" 
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-3"
          >
            Technical Skills & Stack
          </h1>
          <p className="text-slate-700 max-w-3xl text-sm sm:text-base leading-relaxed">
            A comprehensive overview of modern web technologies, engineering workflows, and quality standards utilized to build scalable, component-driven web applications.
          </p>
        </header>

        {/* Skills Cards Grid (Responsive Grid: 1 col on mobile, 2 cols on tablet/desktop, up to 4 cols on widescreen) */}
        <div 
          role="feed" 
          aria-busy="false"
          className="grid grid-cols-1 md:grid-cols-2  gap-6 sm:gap-8 w-full"
        >
          {skillCategories.map((category) => {
            return (
              <article
                key={category.title}
                tabIndex={0}
                aria-label={`${category.title} skills`}
                className={`group rounded-2xl bg-white bg-gradient-to-br ${category.gradient} border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:border-slate-400 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-brand/60 backdrop-blur-md w-full overflow-hidden shadow-xl`}
              >
                <div>
                  {/* Category Title */}
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-brand-hover transition mb-2 leading-snug">
                    {category.title}
                  </h2>

                  {/* Description */}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {category.description}
                  </p>
                </div>

                <div>
                  {/* Skill Tag Chips */}
                  <div 
                    role="list" 
                    aria-label={`${category.title} skill set`} 
                    className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200/80"
                  >
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        role="listitem"
                        className="text-[11px] sm:text-[12px] px-2.5 py-1 rounded-md bg-white/90 text-slate-700 border border-slate-200/80 whitespace-nowrap"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </main>
  );
}