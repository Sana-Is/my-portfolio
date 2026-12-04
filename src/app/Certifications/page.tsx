'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Award, BookOpen, CheckCircle2 } from 'lucide-react';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  category: 'Next.js & React' | 'CSS & UI Frameworks' | 'HTML & Core Web' | 'UI/UX Design' | 'IT & Systems' | 'Backend & Dev Tools' | 'All';
  description: string;
  skills: string[];
  gradient: string;
  image?: string;
}

const certificationsData: Certification[] = [
  {
    id: 'nextjs-14',
    title: 'Next.js 14: Foundations',
    issuer: 'Pluralsight',
    issuedDate: 'Jul 5, 2026',
    category: 'Next.js & React',
    description: 'Completed foundational training in Next.js 14, learning modern web development concepts including the App Router, file-based routing, layouts, Server and Client Components, data fetching, API routes, and building fast, scalable, and SEO-friendly React applications.',
    skills: ['Next.js 14', 'App Router', 'Server Components', 'SEO', 'React.js'],
    // Ocean Blue Glow
    gradient: 'from-blue-700/50 via-indigo-600/20 to-blue-100',
    image: '/cert-nextjs-14.png',
  },
  {
    id: 'nextjs-12',
    title: 'Next.js 12: The Big Picture',
    issuer: 'Pluralsight',
    issuedDate: 'Jul 5, 2026',
    category: 'Next.js & React',
    description: 'Completed training on the fundamentals of Next.js, including routing, page rendering, data fetching, API routes, and performance optimization. Gained an understanding of how Next.js extends React to build fast, scalable web applications.',
    skills: ['Next.js', 'Page Rendering', 'Data Fetching', 'API Routes'],
    // Electric Cyan Glow
    gradient: 'from-cyan-600/50 via-blue-600/20 to-cyan-100',
    image: '/cert-nextjs-12.png',
  },
  {
    id: 'tailwind-css',
    title: 'Tailwind CSS Foundations',
    issuer: 'Pluralsight',
    issuedDate: 'Jul 4, 2026',
    category: 'CSS & UI Frameworks',
    description: 'Completed training on Tailwind CSS fundamentals, including utility-first styling, responsive design, layout creation, typography, spacing, colors, and building modern user interfaces efficiently.',
    skills: ['Tailwind CSS', 'Responsive Design', 'Utility-First Styling', 'UI Architecture'],
    // Mint Emerald Glow
    gradient: 'from-emerald-600/50 via-teal-600/20 to-emerald-100',
    image: '/cert-tailwind-css.png',
  },
  {
    id: 'css-layouts',
    title: 'Creating Page Layouts with CSS',
    issuer: 'Pluralsight',
    issuedDate: 'Jul 19, 2026',
    category: 'CSS & UI Frameworks',
    description: 'Completed training focused on building modern, responsive web layouts using CSS. Learned how to structure web pages with Flexbox and CSS Grid, manage spacing and positioning, create responsive designs, and apply CSS best practices.',
    skills: ['CSS Grid', 'Flexbox', 'Responsive Layouts', 'CSS3'],
    // Teal-Sky Glow
    gradient: 'from-teal-600/50 via-sky-600/20 to-teal-100',
    image: '/cert-css-layouts.png',
  },
  {
    id: 'bootstrap-responsive',
    title: 'Bootstrap: Build Interactive & Responsive Web Apps',
    issuer: 'Pluralsight',
    issuedDate: 'Jun 12, 2026',
    category: 'CSS & UI Frameworks',
    description: 'Completed training on building responsive and interactive web interfaces using Bootstrap. Learned how to use Bootstrap grid system, components, utilities, and responsive design techniques.',
    skills: ['Bootstrap', 'Grid System', 'UI Components', 'Responsive Web'],
    // Deep Indigo-Purple Glow
    gradient: 'from-indigo-700/50 via-purple-600/20 to-indigo-100',
    image: '/cert-bootstrap.png',
  },
  {
    id: 'accessible-web-design',
    title: 'Foundations of Accessible Web Design',
    issuer: 'Pluralsight',
    issuedDate: 'May 13, 2026',
    category: 'HTML & Core Web',
    description: 'Learned accessibility best practices, semantic HTML, inclusive design principles, and techniques for building user-friendly and accessible web applications.',
    skills: ['Web Accessibility (a11y)', 'Semantic HTML', 'Inclusive Design', 'ARIA'],
    // Velvet Purple Glow
    gradient: 'from-purple-700/50 via-pink-600/20 to-purple-100',
    image: '/cert-accessible-web-design.png',
  },
  {
    id: 'html-css-js-big-picture',
    title: 'HTML, CSS, and JavaScript: The Big Picture',
    issuer: 'Pluralsight',
    issuedDate: 'May 13, 2026',
    category: 'HTML & Core Web',
    description: 'Gained a strong understanding of core frontend technologies, including HTML structure, CSS styling, JavaScript functionality, and the fundamentals of building interactive web experiences.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Core Web Tech'],
    // Hot Pink Glow
    gradient: 'from-pink-700/50 via-rose-600/20 to-pink-100',
    image: '/cert-html-css-js-big-picture.png',
  },
  {
    id: 'web-dev-html-css',
    title: 'Web Development with HTML & CSS: The Big Picture',
    issuer: 'Pluralsight',
    issuedDate: 'Jun 12, 2026',
    category: 'HTML & Core Web',
    description: 'Completed foundational training in web development using HTML and CSS. Learned how websites are structured, how HTML defines content semantics, and how CSS creates responsive layouts.',
    skills: ['HTML Architecture', 'CSS Styling', 'Semantic Tags', 'Web Structure'],
    // Coral Rose Glow
    gradient: 'from-rose-700/50 via-orange-600/20 to-rose-100',
    image: '/cert-web-dev-html-css.png',
  },
  {
    id: 'html5-css3-interactive',
    title: 'HTML5 & CSS3: Tag, Attribute & Selector Additions',
    issuer: 'Pluralsight',
    issuedDate: 'May 14, 2026',
    category: 'HTML & Core Web',
    description: 'Developed knowledge of modern HTML5 tags, attributes, and CSS3 selectors to build structured, accessible, and maintainable user interfaces.',
    skills: ['HTML5 Tags', 'CSS3 Selectors', 'Modern Attributes', 'UI Structure'],
    // Warm Amber Glow
    gradient: 'from-amber-600/50 via-yellow-600/20 to-amber-100',
    image: '/cert-html5-css3.png',
  },
  {
    id: 'figma-product-design',
    title: 'Product Design with Figma',
    issuer: 'Pluralsight',
    issuedDate: 'Jul 19, 2026',
    category: 'UI/UX Design',
    description: 'Gained practical knowledge of UI/UX design workflows, interactive prototypes, layout systems, and translating design concepts directly into frontend web applications.',
    skills: ['Figma', 'Product Design', 'UI/UX Prototyping', 'Design Systems'],
    // Violet Neon Glow
    gradient: 'from-violet-700/50 via-fuchsia-600/20 to-violet-100',
    image: '/cert-figma-product-design.png',
  },
  {
    id: 'figma-getting-started',
    title: 'Figma: Getting Started',
    issuer: 'Pluralsight',
    issuedDate: 'Jul 19, 2026',
    category: 'UI/UX Design',
    description: 'Learned the essential basics of Figma, including UI design workflows, component creation, auto-layout, and prototyping for web and app interfaces.',
    skills: ['Figma Fundamentals', 'Component Design', 'Web Layouts', 'Wireframing'],
    // Magenta Pink Glow
    gradient: 'from-fuchsia-700/50 via-pink-600/20 to-fuchsia-100',
    image: '/cert-figma-getting-started.png',
  },
  {
    id: 'cisco-it-essentials',
    title: 'IT Essentials Course',
    issuer: 'Cisco Networking Academy',
    issuedDate: 'Dec 19, 2025',
    category: 'IT & Systems',
    description: 'Comprehensive training in hardware engineering, operating system installation, system troubleshooting, networking fundamentals, and computer architecture.',
    skills: ['Computer Hardware', 'Systems IT', 'Networking Fundamentals', 'Troubleshooting'],
    // Bright Sky Blue Glow
    gradient: 'from-sky-600/50 via-indigo-600/20 to-sky-100',
    image: '/cert-it-essentials.png',
  },
  {
    id: 'cisco-os-basics',
    title: 'Operating System Basic Course',
    issuer: 'Cisco Networking Academy',
    issuedDate: 'Jan 20, 2026',
    category: 'IT & Systems',
    description: 'Foundational training covering core operating system principles, process management, memory allocation, system security, and command-line interfaces.',
    skills: ['Operating Systems', 'CLI & Shell', 'System Architecture', 'Process Management'],
    gradient: 'from-blue-800/50 via-cyan-600/20 to-blue-100',
    image: '/cert-os-basics.png',
  },
  {
    id: 'ibm-web-dev',
    title: 'Web Development Basics',
    issuer: 'IBM',
    issuedDate: 'Nov 10, 2025',
    category: 'HTML & Core Web',
    description: 'Completed IBM foundational training covering basic client-server architecture, core web development protocols, front-end technologies, and web application design.',
    skills: ['IBM Web Basics', 'Client-Server Architecture', 'HTTP/Web Fundamentals'],
    // Royal Sapphire Glow
    gradient: 'from-blue-700/50 via-teal-600/20 to-blue-100',
    image: '/cert-ibm-web-dev.jpg',
  },
  {
    id: 'rest-api-node-express',
    title: 'Build a REST API with Node and Express',
    issuer: 'Pluralsight',
    issuedDate: 'Dec 4, 2026',
    category: 'Backend & Dev Tools',
    description: 'Completed hands-on training building a REST API using Node.js and Express, covering routing, middleware, request handling, and backend application structure.',
    skills: ['Node.js', 'Express', 'REST API', 'Backend Development'],
    // Node Green Glow
    gradient: 'from-lime-600/50 via-green-600/20 to-lime-100',
    image: '/cert-restapi-node-express.png',
  },
  {
    id: 'github-foundations',
    title: 'GitHub Foundations: Git and GitHub',
    issuer: 'Pluralsight',
    issuedDate: 'Nov 17, 2026',
    category: 'Backend & Dev Tools',
    description: 'Completed foundational training in version control using Git and GitHub, including repositories, branching, commits, pull requests, and collaborative development workflows.',
    skills: ['Git', 'GitHub', 'Version Control', 'Collaboration'],
    // Slate Graphite Glow
    gradient: 'from-slate-700/50 via-gray-600/20 to-slate-100',
    image: '/cert-github-foundations.png',
  },
  {
    id: 'claude-code-intro',
    title: 'Introduction to Claude Code',
    issuer: 'Pluralsight',
    issuedDate: 'Nov 16, 2026',
    category: 'Backend & Dev Tools',
    description: 'Learned the fundamentals of using Claude Code as an AI-powered development assistant for coding workflows, automation, and productivity within modern software projects.',
    skills: ['Claude Code', 'AI Tooling', 'Developer Productivity'],
    // Warm Orange Glow
    gradient: 'from-orange-600/50 via-amber-600/20 to-orange-100',
    image: '/cert-claude-code-intro.png',
  },
  {
    id: 'wordpress-basics',
    title: 'Getting Started with WordPress',
    issuer: 'Pluralsight',
    issuedDate: 'Jul 30, 2026',
    category: 'CSS & UI Frameworks',
    description: 'Learned the fundamentals of WordPress, including site setup, themes, plugins, and content management for building and maintaining websites.',
    skills: ['WordPress', 'CMS', 'Themes & Plugins', 'Site Setup'],
    // Indigo Blue Glow
    gradient: 'from-indigo-600/50 via-blue-600/20 to-indigo-100',
    image: '/cert-wordpress.png',
  },
  {
    id: 'php-big-picture',
    title: 'PHP: The Big Picture',
    issuer: 'Pluralsight',
    issuedDate: 'Jul 31, 2026',
    category: 'Backend & Dev Tools',
    description: 'Gained a foundational understanding of PHP, covering server-side scripting concepts, syntax basics, and how PHP powers dynamic web applications.',
    skills: ['PHP', 'Server-Side Scripting', 'Backend Fundamentals'],
    // Violet Indigo Glow
    gradient: 'from-violet-600/50 via-indigo-600/20 to-violet-100',
    image: '/cert-php.png',
  },
  {
    id: 'typescript-foundations',
    title: 'TypeScript Foundations: The Big Picture',
    issuer: 'Pluralsight',
    issuedDate: 'Jun 14, 2026',
    category: 'Next.js & React',
    description: 'Learned the core concepts of TypeScript, including static typing, interfaces, and how it improves reliability and maintainability in JavaScript projects.',
    skills: ['TypeScript', 'Static Typing', 'Type Safety'],
    // Sky Blue Glow
    gradient: 'from-sky-600/50 via-cyan-600/20 to-sky-100',
    image: '/cert-typescript-foundations.png',
  },
  {
    id: 'app-router-nextjs14',
    title: 'Using the App Router in Next.js 14',
    issuer: 'Pluralsight',
    issuedDate: 'Aug 17, 2026',
    category: 'Next.js & React',
    description: 'Completed focused training on the Next.js 14 App Router, covering nested layouts, routing conventions, Server Components, and modern data-fetching patterns.',
    skills: ['Next.js 14', 'App Router', 'Routing', 'Server Components'],
    // Teal Emerald Glow
    gradient: 'from-teal-700/50 via-emerald-600/20 to-teal-100',
    image: '/cert-app-router-nextjs14.png',
  },
];

const categories = ['All', 'Next.js & React', 'CSS & UI Frameworks', 'HTML & Core Web', 'UI/UX Design', 'IT & Systems', 'Backend & Dev Tools'] as const;

export default function Certifications() {
  const [activeFilter, setActiveFilter] = useState<Certification['category']>('All');

  const sortedCerts = [...certificationsData].sort(
    (a, b) => new Date(b.issuedDate).getTime() - new Date(a.issuedDate).getTime()
  );

  const filteredCerts = activeFilter === 'All'
    ? sortedCerts
    : sortedCerts.filter((cert) => cert.category === activeFilter);

  return (
    <section 
      aria-labelledby="certifications-heading" 
      className="w-full min-h-screen py-16 sm:py-24 bg-purple-50 relative overflow-hidden"
    >
      {/* Soft background glow */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] lg:w-[800px] h-[350px] sm:h-[600px] lg:h-[800px] bg-brand/10 blur-[100px] sm:blur-[160px] rounded-full pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <header className="mb-10 mt-20 sm:mb-14 text-center md:text-left">
          {/* <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-300 text-slate-700 text-xs sm:text-sm font-medium mb-4 backdrop-blur-sm shadow-inner">
            <Award className="w-3.5 h-3.5 text-brand-hover" aria-hidden="true" /> 
            <span>Professional Learning & Credentials</span>
          </div> */}
          <h2 
            id="certifications-heading" 
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-3"
          >
            Certifications & Courses
          </h2>
          <p className="text-slate-700 max-w-3xl text-sm sm:text-base leading-relaxed">
            A continuous learning record across modern web frameworks, UI engineering, accessibility standards, and IT system fundamentals.
          </p>
        </header>

        {/* Filter Navigation */}
        <div 
          role="region" 
          aria-label="Filter certifications by category" 
          className="flex flex-wrap items-center gap-2 sm:gap-3 mb-8 sm:mb-12 border-b border-slate-200/80 pb-5 overflow-x-auto focus:outline-none"
        >
          {categories.map((category) => {
            const isSelected = activeFilter === category;
            return (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                aria-pressed={isSelected}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-brand/50 ${
                  isSelected
                    ? 'bg-brand text-white shadow-lg shadow-brand/25 ring-2 ring-brand/40'
                    : 'bg-white/80 text-slate-600 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Dynamic Card Grid */}
        <div 
          role="feed" 
          aria-busy="false"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 w-full"
        >
          {filteredCerts.map((cert) => (
            <article
              key={cert.id}
              tabIndex={0}
              aria-label={`${cert.title} certified by ${cert.issuer}`}
              className={`group rounded-2xl bg-white bg-gradient-to-br ${cert.gradient} border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:border-slate-400 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-brand/60 backdrop-blur-md w-full overflow-hidden shadow-xl`}
            >
              <div>
                {/* Certificate Preview Image */}
                {cert.image && (
                  <div className="relative w-full aspect-[4/3] mb-4 rounded-xl overflow-hidden border border-slate-200/90 bg-white">
                    <Image
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
                )}

                {/* Header Badge Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white/90 text-slate-800 border border-slate-200">
                    <BookOpen className="w-3.5 h-3.5 text-brand-hover" aria-hidden="true" /> 
                    <span>{cert.issuer}</span>
                  </span>
                  <time 
                    dateTime={cert.issuedDate} 
                    className="text-[11px] font-medium text-slate-600 bg-white/80 px-2.5 py-1 rounded-md border border-slate-200"
                  >
                    Issued: {cert.issuedDate}
                  </time>
                </div>

                {/* Course Title */}
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-brand-hover transition mb-2 leading-snug">
                  {cert.title}
                </h3>

                {/* Course Description */}
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                  {cert.description}
                </p>
              </div>

              <div>
                {/* Skill Tag Chips */}
                <div 
                  role="list" 
                  aria-label="Associated skills" 
                  className="flex flex-wrap gap-1.5 mb-5 pt-4 border-t border-slate-200/80"
                >
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      role="listitem"
                      className="text-[11px] sm:text-[12px] px-2.5 py-1 rounded-md bg-white/90 text-slate-700 border border-slate-200/80 whitespace-nowrap"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Status Indicator */}
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" /> 
                  <span>Verified Training Completed</span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}