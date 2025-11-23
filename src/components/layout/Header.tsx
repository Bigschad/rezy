'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Rezy
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/properties" className="text-gray-700 hover:text-blue-600 transition">
              Biens
            </Link>
            <Link href="/valuation" className="text-gray-700 hover:text-blue-600 transition">
              Estimation
            </Link>
            <Link href="/solvency" className="text-gray-700 hover:text-blue-600 transition">
              Solvabilité
            </Link>
            <Link href="/virtual-tour" className="text-gray-700 hover:text-blue-600 transition">
              Visite 360°
            </Link>
            <Link href="/ai-staging" className="text-gray-700 hover:text-blue-600 transition">
              Aménagement IA
            </Link>
            <Link
              href="/contact"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <Link href="/properties" className="text-gray-700 hover:text-blue-600">Biens</Link>
              <Link href="/valuation" className="text-gray-700 hover:text-blue-600">Estimation</Link>
              <Link href="/solvency" className="text-gray-700 hover:text-blue-600">Solvabilité</Link>
              <Link href="/virtual-tour" className="text-gray-700 hover:text-blue-600">Visite 360°</Link>
              <Link href="/ai-staging" className="text-gray-700 hover:text-blue-600">Aménagement IA</Link>
              <Link href="/contact" className="text-blue-600 font-medium">Contact</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
