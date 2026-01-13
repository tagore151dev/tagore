'use client';

import Link from 'next/link';
import { Mail, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-sage-900 text-cream-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-serif font-semibold mb-4">Tagore</h3>
            <p className="text-cream-200 text-sm leading-relaxed max-w-md">
              AI That Doesn&apos;t Just Think—It Delivers. We build intelligent systems that solve real problems, 
              cut costs by millions, and transform how organizations operate.
            </p>
            <div className="flex items-center space-x-4 mt-6">
              <a href="mailto:hello@tagore.ai" className="text-cream-200 hover:text-cream-50 transition-colors">
                <Mail size={20} />
              </a>
              <a href="#" className="text-cream-200 hover:text-cream-50 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-cream-200 hover:text-cream-50 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-cream-200 hover:text-cream-50 transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-cream-200 hover:text-cream-50 transition-colors">About</Link></li>
              <li><Link href="/capabilities" className="text-cream-200 hover:text-cream-50 transition-colors">Capabilities</Link></li>
              <li><Link href="/portfolio" className="text-cream-200 hover:text-cream-50 transition-colors">Portfolio</Link></li>
              <li><Link href="/contact" className="text-cream-200 hover:text-cream-50 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold mb-4">Capabilities</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-cream-200">Automations & Agents</li>
              <li className="text-cream-200">Custom AI Models</li>
              <li className="text-cream-200">Infrastructure & Deployment</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sage-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-cream-300">
          <p>&copy; {new Date().getFullYear()} Tagore. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-cream-50 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-cream-50 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
