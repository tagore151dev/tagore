'use client';

import { useState } from 'react';
import AnimatedText from '@/components/AnimatedText';
import FadeInSection from '@/components/FadeInSection';
import { Mail, Linkedin, Twitter } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    industry: '',
    message: '',
    timeline: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <AnimatedText 
          as="h1" 
          className="text-5xl md:text-6xl font-serif font-light text-sage-900 mb-8 text-center"
        >
          Let's Talk About What's Possible
        </AnimatedText>
        <p className="text-xl text-sage-700 text-center mb-16 max-w-3xl mx-auto">
          No sales pitch. No obligation. Just an honest conversation about your challenges and whether AI can solve them.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <FadeInSection>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-sage-900 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-cream-50 border border-sage-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-sage-900 transition-all"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-sage-900 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-cream-50 border border-sage-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-sage-900 transition-all"
                />
              </div>

              <div>
                <label htmlFor="organization" className="block text-sm font-medium text-sage-900 mb-2">
                  Organization
                </label>
                <input
                  type="text"
                  id="organization"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-cream-50 border border-sage-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-sage-900 transition-all"
                />
              </div>

              <div>
                <label htmlFor="industry" className="block text-sm font-medium text-sage-900 mb-2">
                  Industry
                </label>
                <select
                  id="industry"
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-cream-50 border border-sage-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-sage-900 transition-all"
                >
                  <option value="">Select an industry</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="financial">Financial Services</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="ecommerce">E-commerce</option>
                  <option value="legal">Legal</option>
                  <option value="automotive">Automotive</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-sage-900 mb-2">
                  What are you trying to solve? *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-cream-50 border border-sage-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-sage-900 transition-all resize-none"
                />
              </div>

              <div>
                <label htmlFor="timeline" className="block text-sm font-medium text-sage-900 mb-2">
                  Preferred Timeline
                </label>
                <select
                  id="timeline"
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-cream-50 border border-sage-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-sage-900 transition-all"
                >
                  <option value="">Select a timeline</option>
                  <option value="exploratory">Exploratory</option>
                  <option value="1-3">1-3 months</option>
                  <option value="3-6">3-6 months</option>
                  <option value="6+">6+ months</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-sage-900 text-cream-50 rounded-sm hover:bg-sage-800 transition-all duration-300 font-medium"
              >
                Start the Conversation
              </button>

              <p className="text-sm text-sage-600 text-center">
                We respect your privacy. Your information will never be shared or sold.
              </p>
            </form>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-4">Alternative Contact</h3>
                <div className="space-y-3">
                  <a href="mailto:hello@tagore.ai" className="flex items-center text-sage-700 hover:text-sage-900 transition-colors">
                    <Mail className="mr-3" size={20} />
                    hello@tagore.ai
                  </a>
                  <a href="#" className="flex items-center text-sage-700 hover:text-sage-900 transition-colors">
                    <Linkedin className="mr-3" size={20} />
                    LinkedIn
                  </a>
                  <a href="#" className="flex items-center text-sage-700 hover:text-sage-900 transition-colors">
                    <Twitter className="mr-3" size={20} />
                    Twitter
                  </a>
                </div>
              </div>

              <div className="bg-cream-100 p-6 rounded-sm">
                <h3 className="text-xl font-serif font-semibold text-sage-900 mb-4">What Happens Next</h3>
                <ol className="space-y-4">
                  <li className="flex">
                    <span className="flex-shrink-0 w-8 h-8 bg-sage-900 text-cream-50 rounded-full flex items-center justify-center font-semibold mr-3">
                      1
                    </span>
                    <div>
                      <p className="text-sage-700">We'll review your inquiry within 24 hours</p>
                    </div>
                  </li>
                  <li className="flex">
                    <span className="flex-shrink-0 w-8 h-8 bg-sage-900 text-cream-50 rounded-full flex items-center justify-center font-semibold mr-3">
                      2
                    </span>
                    <div>
                      <p className="text-sage-700">If it seems like a good fit, we'll schedule a 30-minute discovery call</p>
                    </div>
                  </li>
                  <li className="flex">
                    <span className="flex-shrink-0 w-8 h-8 bg-sage-900 text-cream-50 rounded-full flex items-center justify-center font-semibold mr-3">
                      3
                    </span>
                    <div>
                      <p className="text-sage-700">We'll provide an honest assessment of whether AI can solve your problem—and if we're the right team to do it</p>
                    </div>
                  </li>
                </ol>
              </div>

              <div className="bg-cream-100 p-6 rounded-sm">
                <h3 className="text-xl font-serif font-semibold text-sage-900 mb-4">Common Questions</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold text-sage-900 mb-1">What size companies do you work with?</p>
                    <p className="text-sm text-sage-700">We work with mid-market to enterprise organizations across industries. Our typical clients have 50+ employees and clear operational challenges that AI can address.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-sage-900 mb-1">How long does a typical project take?</p>
                    <p className="text-sm text-sage-700">It depends on complexity. Simple automation projects can be deployed in 4-6 weeks. Custom model development typically takes 2-4 months. Infrastructure projects range from 3-6 months.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-sage-900 mb-1">What if AI isn't the right solution?</p>
                    <p className="text-sm text-sage-700">We'll tell you. We're not interested in selling AI for AI's sake. If there's a simpler, more cost-effective solution, we'll recommend it—even if it means we don't get the project.</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </div>
  );
}
