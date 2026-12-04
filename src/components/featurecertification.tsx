'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  period: string;
  description: string;
  skills: string[];
  gradient: string;
  verifyUrl?: string;
  image?: string;
}

const featuredCertifications: Certification[] = [
  {
    id: 'frontend-lexicon',
    title: 'Frontend Developer Training Certification',
    issuer: 'Lexicon Stockholm',
    period: '2026',
    description: 'Intensive developer qualification covering modern React, Next.js App Router, TypeScript, semantic HTML5, WCAG accessibility standards, and Tailwind CSS.',
    skills: ['React', 'Next.js', 'TypeScript', 'WCAG (a11y)'],
    gradient: 'from-emerald-700/50 via-teal-600/20 to-emerald-100',
    image: '/cert-lexicon-diploma.png',
  },
  {
    id: 'rest-api-node-express',
    title: 'Build a REST API with Node and Express',
    issuer: 'Pluralsight',
    period: 'Dec 4, 2026',
    description: 'Completed hands-on training building a REST API using Node.js and Express, covering routing, middleware, request handling, and backend application structure.',
    skills: ['Node.js', 'Express', 'REST API', 'Backend Development'],
    gradient: 'from-lime-600/50 via-green-600/20 to-lime-100',
    image: '/cert-restapi-node-express.png',
  },
];

export default function FeaturedCertifications() {
  return (
    <section 
      aria-labelledby="featured-certifications-heading" 
      className="w-full py-12 sm:py-16 px-4 sm:px-8 lg:px-16 bg-purple-50 mt-4 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <header className="mb-8 text-center md:text-left">
          <h2
            id="featured-certifications-heading" 
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Featured Certifications
          </h2>
        </header>

        {/* 2-Card Single Row Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 w-full mb-8">
          {featuredCertifications.map((cert) => (
            <article
              key={cert.id}
              tabIndex={0}
              aria-label={`${cert.title} issued by ${cert.issuer}`}
              className={`group rounded-2xl bg-white bg-linear-to-br ${cert.gradient} border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:border-slate-400 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-brand/60 backdrop-blur-md w-full overflow-hidden shadow-xl`}
            >
              <div>
                {cert.image && (
                  <div className="relative w-full aspect-[4/3] mb-4 rounded-xl overflow-hidden border border-slate-200/90 bg-white">
                    <Image
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white/90 text-slate-800 border border-slate-200">
                    <span>{cert.issuer}</span>
                  </span>
                  <div className="flex items-center gap-2 text-[11px] font-medium text-slate-600 bg-white/80 px-2.5 py-1 rounded-md border border-slate-200">
                    <span>{cert.period}</span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-brand-hover transition mb-3 leading-snug">
                  {cert.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                  {cert.description}
                </p>
              </div>

              <div>
                <div 
                  role="list" 
                  aria-label="Skills certified" 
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

                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                  <span>Verified Credential</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Link to view all certifications */}
        <div className="text-center md:text-left">
          <Link
            href="/Certifications"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-slate-900 hover:text-brand-hover transition group focus:outline-none focus:underline"
          >
            <span>View All Certificates & Credentials</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition shrink-0" />
          </Link>
        </div>

      </div>
    </section>
  );
}