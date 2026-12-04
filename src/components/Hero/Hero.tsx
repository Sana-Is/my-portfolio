'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Code, Globe, Mail, ExternalLink, ArrowRight } from 'lucide-react';

const featuredProjects = [
  {
    id: 'ecommerce',
    title: 'E-Commerce Platform',
    subtitle: 'Modern Web Shop with Supabase Auth',
    tags: ['Next.js', 'Supabase', 'Shadcn UI', 'Cookies', 'TypeScript', 'Stripe'],
    liveUrl: 'https://web-shop-group-4.vercel.app/en',
    imageSrc: '/E-commerce.png',
    gradient: 'from-emerald-700/50 via-teal-600/20 to-emerald-100',
    accent: 'bg-emerald-500/20 text-emerald-900 border border-emerald-500/40',
  },
  {
    id: 'elderlycare-dashboard',
    title: 'ElderlyCare Dashboard',
    subtitle: 'Elderly Care & Staff Rostering',
    tags: ['Next.js', 'Prisma', 'Tailwind', 'TypeScript'],
    liveUrl: 'https://omsorg-dashboard-alpha.vercel.app/',
    imageSrc: '/elderly_care_dashboard.png',
    gradient: 'from-blue-700/50 via-indigo-600/20 to-blue-100',
    accent: 'bg-blue-500/20 text-blue-900 border border-blue-500/40',
  },
  {
    id: 'task-tracker',
    title: 'Task Tracker',
    subtitle: 'Pure TypeScript & DOM Logic',
    tags: ['TypeScript', 'HTML5', 'CSS3'],
    liveUrl: 'https://Sana-Is.github.io/task-tracker/',
    imageSrc: '/task_tracker.png',
    gradient: 'from-purple-700/50 via-pink-600/20 to-purple-100',
    accent: 'bg-purple-500/20 text-purple-900 border border-purple-500/40',
  },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState(0);
  const currentProject = featuredProjects[activeTab];

  return (
    <section className="pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-36 md:pb-24 bg-purple-50 text-slate-900 px-4 sm:px-6 relative overflow-hidden">
      {/* Background soft glow effect */}
      <div className="absolute top-1/2 left-1/2 lg:left-1/4 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-brand/10 blur-[100px] sm:blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mt-4 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center relative z-10">
        
        {/* LEFT COLUMN: Profile, Intro & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-4 sm:space-y-6">
          
          {/* Header Row with Photo & Welcome Badge */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4">
            <div className="relative w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden border-2 border-brand/50 shadow-lg shadow-brand/20 shrink-0">
             <Image 
  src="/profile-2.jpeg"
  alt="Sana" 
  fill 
  priority 
  sizes="(max-width: 640px) 160px, (max-width: 1024px) 192px, 224px"
  className="object-cover object-top" 
/>
            </div>
            {/* <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-brand/30 text-slate-800 text-xs sm:text-sm font-semibold">
              Welcome to my portfolio
            </div> */}
            {/* Main Headline */}
         <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
  Hello, <br /> I&apos;m <span className="text-brand-hover">Sana</span>
</h1>
          </div>

          {/* Main Headline
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
            Hi, I&apos;m <span className="text-brand-hover">Sana</span>
          </h1> */}

          {/* Subtitle */}
          <p className="text-slate-700 text-sm sm:text-base lg:text-lg max-w-xl leading-relaxed">
            I’m a Front-End Developer crafting responsive, scalable web applications with React, Next.js, and TypeScript. With a background in applied physics, embedded systems, and hardware engineering, I bring analytical thinking and problem-solving skills to building intuitive, accessible user experiences. Currently gaining hands-on industry experience at Desquare AB, I’m passionate about turning complex challenges into elegant digital solutions.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 sm:gap-4 items-center pt-1 sm:pt-2 w-full sm:w-auto">
            <Link
              href="/projects"
              className="w-full sm:w-auto px-5 sm:px-6 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white font-medium text-sm transition shadow-lg shadow-brand/25 flex items-center justify-center gap-2"
            >
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-5 sm:px-6 py-3 rounded-xl border border-slate-300 hover:border-slate-400 text-slate-800 font-medium text-sm transition bg-white/50 hover:bg-slate-100 text-center"
            >
              Get in Touch
            </Link>
          </div>

          {/* Social Links Icons */}
          <div className="flex items-center gap-3 pt-1 sm:pt-2 text-slate-600">
            <a 
              href="https://github.com/Sana-Is"
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-full bg-white/80 border border-slate-200 hover:text-brand-hover hover:border-brand/50 transition"
            >
              <Code className="w-5 h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/ashahsana/" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-full bg-white/80 border border-slate-200 hover:text-brand-hover hover:border-brand/50 transition"
            >
              <Globe className="w-5 h-5" />
            </a>
            <a 
              href="mailto:ashahsana@gmail.com" 
              aria-label="Email Contact"
              className="p-2.5 rounded-full bg-white/80 border border-slate-200 hover:text-brand-hover hover:border-brand/50 transition"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: Featured Project Interactive Card */}
        <div className="lg:col-span-5 w-full mt-4 lg:mt-0">
          <div className="rounded-2xl bg-white/70 border border-slate-300 p-4 sm:p-6 shadow-2xl relative overflow-hidden backdrop-blur-md">
            
            {/* Top Badge */}
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-300">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-900 uppercase tracking-wider">
                Featured Highlights
              </span>
            </div>

            {/* Quick Switcher Tabs */}
            <div className="flex sm:flex-col lg:flex-row gap-2 mb-4 sm:mb-6 overflow-x-auto pb-2 scrollbar-none -mx-1 px-1">
              {featuredProjects.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setActiveTab(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap shrink-0 ${
                    activeTab === idx
                      ? p.accent
                      : 'bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200'
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>

            {/* Featured Card Display with Distinct Gradient Effect */}
            <div className={`rounded-xl p-4 sm:p-5 border border-slate-200 bg-white bg-gradient-to-br ${currentProject.gradient} transition-all duration-300 w-full overflow-hidden shadow-xl`}>
              <div className="relative w-full aspect-[16/10] mb-4 rounded-lg overflow-hidden border border-slate-200/80 bg-white">
                <Image
                  src={currentProject.imageSrc}
                  alt={`${currentProject.title} preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-top"
                />
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1 leading-snug">{currentProject.title}</h3>
              <p className="text-slate-600 text-xs sm:text-sm mb-4 leading-normal">{currentProject.subtitle}</p>

              {/* Tag Chips */}
              <div className="flex flex-wrap gap-1.5 mb-5 sm:mb-6 max-w-full">
                {currentProject.tags.map((tag) => (
                  <span key={tag} className="text-[11px] sm:text-[12px] px-2 py-0.5 rounded bg-white/90 text-slate-700 border border-slate-200 whitespace-nowrap">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Direct Live Link */}
              <a
                href={currentProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between w-full px-3.5 sm:px-4 py-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-xs sm:text-sm font-semibold text-gray-700 border border-slate-300/60 transition group"
              >
                <span>Launch Live Application</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition shrink-0" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}