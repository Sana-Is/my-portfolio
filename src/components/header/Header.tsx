'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Background', href: '/Background' },
    { name: 'Certifications', href: '/Certifications' },
    { name: 'Skills', href: '/skills' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-pink-50 backdrop-blur-md z-50 border-b border-slate-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image 
            src="/portfolio.svg" 
            alt="Portfolio Logo" 
            width={36} 
            height={36} 
            className="w-auto h-8 sm:h-9 transition-transform group-hover:scale-105"
            priority
          />
          <span className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-brand-hover transition">
            Portfolio
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6 text-slate-700 font-medium text-sm sm:text-base">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`transition hover:text-brand-hover ${
                  isActive ? 'text-brand-hover font-semibold' : ''
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          {/* <Link
            href="/contact"
            className={`px-4 py-2 rounded-lg transition font-medium text-sm ${
              pathname === '/contact'
                ? 'bg-brand-hover text-slate-900 shadow-md shadow-brand/25'
                : 'bg-brand hover:bg-brand-hover text-white'
            }`}
          >
            Contact
          </Link> */}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-700 p-2 rounded-lg hover:bg-slate-100 transition"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white/95 border-b border-slate-200 px-6 py-4 flex flex-col gap-4 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`transition ${
                  isActive ? 'text-brand-hover font-semibold' : 'text-slate-700 hover:text-brand-hover'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className={`transition font-semibold ${
              pathname === '/contact' ? 'text-brand-hover font-bold' : 'text-slate-700 hover:text-brand-hover'
            }`}
          >
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}