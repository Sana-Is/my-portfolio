'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  gradient: string;
}

const featuredEducation: EducationItem[] = [
  {
    id: 'stockholm-master',
    degree: "Master's Degree in Physics (Electronics)",
    institution: 'Stockholm University',
    location: 'Stockholm, Sweden',
    period: '2013 – 2017',
    description: 'Specialization in Electronics with hands-on experience in FPGA-based system design, control systems, and measurement architectures on the Zynq-7000 platform.',
    highlights: ['FPGA / Zynq-7000', 'Digital Electronics', 'Signal Processing'],
    gradient: 'from-blue-700/50 via-indigo-600/20 to-blue-100',
  },
  {
    id: 'karachi-master',
    degree: ' Master&apos;s in Applied Physics (Electronics)',
    institution: 'University Education',
    location: 'Karachi, Pakistan',
    period: '2003 – 2004',
    description: 'Provided a deep theoretical and practical understanding of digital logic, circuit design, embedded microcontrollers, and experimental engineering techniques.',
    highlights: ['Single board computer','C-language','Numerical Analysis', 'Computational Logic', 'Digital/Analog Electronics'],
    gradient: 'from-purple-700/50 via-pink-600/20 to-purple-100',
  },
];

export default function FeaturedEducation() {
  return (
    <section 
      aria-labelledby="featured-education-heading" 
      className=" py-12 sm:py-16 px-4 sm:px-8 lg:px-16 bg-purple-50 mt-4 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <header className="mb-8 text-center md:text-left">
          <h2
            id="featured-education-heading" 
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Featured Education
          </h2>
        </header>

        {/* 2-Card Single Row Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 w-full mb-8">
          {featuredEducation.map((item) => (
            <article
              key={item.id}
              tabIndex={0}
              aria-label={`${item.degree} at ${item.institution}`}
              className={`group rounded-2xl bg-white bg-linear-to-br ${item.gradient} border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:border-slate-400 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-brand/60 backdrop-blur-md w-full overflow-hidden shadow-xl`}
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-brand-hover transition leading-snug">
                    {item.degree}
                  </h3>
                  <div className="flex items-center gap-2 text-[11px] font-medium text-slate-600 bg-white/80 px-2.5 py-1 rounded-md border border-slate-200 shrink-0">
                    <span>{item.period}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-600 mb-4">
                  <span>{item.location}</span>
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div>
                <div 
                  role="list" 
                  aria-label="Key competencies" 
                  className="flex flex-wrap gap-1.5 mb-5 pt-4 border-t border-slate-200/80"
                >
                  {item.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      role="listitem"
                      className="text-[11px] sm:text-[12px] px-2.5 py-1 rounded-md bg-white/90 text-slate-700 border border-slate-200/80 whitespace-nowrap"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                  <span>Degree & Qualification</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Link to view all educations */}
        <div className="text-center md:text-left">
          <Link
            href="/Background"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-slate-900 hover:text-brand-hover transition group focus:outline-none focus:underline"
          >
            <span>View All Qualifications & Academic Background</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition shrink-0" />
          </Link>
        </div>

      </div>
    </section>
  );
}