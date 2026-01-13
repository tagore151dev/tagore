'use client';

import Link from 'next/link';
import { ArrowRight, Zap, DollarSign, TrendingUp } from 'lucide-react';
import AnimatedText from '@/components/AnimatedText';
import FadeInSection from '@/components/FadeInSection';

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center px-6 lg:px-8 pt-20">
        <div className="max-w-5xl mx-auto text-center">
          <AnimatedText 
            as="h1" 
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-sage-900 mb-6"
          >
            AI That Doesn't Just Think—It Delivers
          </AnimatedText>
          <AnimatedText 
            as="p" 
            className="text-lg md:text-xl text-sage-700 max-w-3xl mx-auto mb-12"
            delay={0.3}
          >
            We build intelligent systems that solve real problems, cut costs by millions, 
            and transform how organizations operate. No buzzwords. Just measurable impact.
          </AnimatedText>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/portfolio" 
              className="inline-flex items-center justify-center px-8 py-4 bg-sage-900 text-cream-50 rounded-sm hover:bg-sage-800 transition-all duration-300 group"
            >
              View Our Work
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link 
              href="/capabilities" 
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-sage-900 text-sage-900 rounded-sm hover:bg-sage-900 hover:text-cream-50 transition-all duration-300"
            >
              Explore Capabilities
            </Link>
          </div>
        </div>
      </section>

      <FadeInSection className="py-24 px-6 lg:px-8 bg-cream-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-sage-900 mb-8 text-center">
            The AI Agency That Speaks Your Language: ROI
          </h2>
          <p className="text-lg text-sage-700 leading-relaxed mb-12 max-w-4xl mx-auto">
            Most AI agencies sell you on potential. We deliver proven results. Our clients don't just implement AI—they see 
            70-85% cost reductions, 10x productivity gains, and millions in additional revenue within months.
          </p>
          <p className="text-lg text-sage-700 leading-relaxed max-w-4xl mx-auto">
            We've saved attorneys 18 hours per week. We've helped manufacturers prevent $3.2M in downtime. 
            We've turned 6-week training cycles into 4.5 days. This isn't experimental technology—it's operational 
            excellence, powered by AI.
          </p>
        </div>
      </FadeInSection>

      <FadeInSection className="py-24 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-sage-100 rounded-full mb-6">
                <Zap className="text-sage-900" size={28} />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-3">15x Faster Processing</h3>
              <p className="text-sage-700">From weeks to hours, hours to minutes</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-sage-100 rounded-full mb-6">
                <DollarSign className="text-sage-900" size={28} />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-3">$20M+ Client Savings</h3>
              <p className="text-sage-700">Real cost reduction, not theoretical efficiency</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-sage-100 rounded-full mb-6">
                <TrendingUp className="text-sage-900" size={28} />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-3">99%+ Accuracy at Scale</h3>
              <p className="text-sage-700">Enterprise-grade reliability, startup agility</p>
            </div>
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="py-24 px-6 lg:px-8 bg-cream-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-sage-900 mb-16 text-center">Our Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-cream-50 p-8 rounded-sm hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-4">Automations & Agents</h3>
              <p className="text-sage-700 leading-relaxed mb-6">
                Intelligent systems that work 24/7. From conversational AI that handles 78% of customer inquiries 
                autonomously to document processing that's 10x faster than human teams.
              </p>
              <Link href="/capabilities#automations" className="text-sage-900 font-medium hover:underline inline-flex items-center">
                Learn More <ArrowRight className="ml-2" size={16} />
              </Link>
            </div>
            <div className="bg-cream-50 p-8 rounded-sm hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-4">Custom AI Models</h3>
              <p className="text-sage-700 leading-relaxed mb-6">
                Purpose-built intelligence for your industry. We don't retrofit generic models—we create domain-specific 
                AI that understands your operations like a 20-year veteran.
              </p>
              <Link href="/capabilities#models" className="text-sage-900 font-medium hover:underline inline-flex items-center">
                Learn More <ArrowRight className="ml-2" size={16} />
              </Link>
            </div>
            <div className="bg-cream-50 p-8 rounded-sm hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-4">Infrastructure & Deployment</h3>
              <p className="text-sage-700 leading-relaxed mb-6">
                Your AI, your environment, your control. Private clouds, on-premise data centers, and edge deployment 
                that keeps your data sovereign and your latency near-zero.
              </p>
              <Link href="/capabilities#infrastructure" className="text-sage-900 font-medium hover:underline inline-flex items-center">
                Learn More <ArrowRight className="ml-2" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="py-24 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-sage-900 mb-4">
            Trusted by Industry Leaders Who Demand Results
          </h2>
          <p className="text-lg text-sage-700 mb-12">
            Healthcare • Financial Services • Manufacturing • E-commerce • Legal • Automotive
          </p>
        </div>
      </FadeInSection>

      <FadeInSection className="py-24 px-6 lg:px-8 bg-sage-900 text-cream-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Ready to Turn AI Hype Into Real Impact?
          </h2>
          <p className="text-xl text-cream-200 mb-12">
            Let's talk about what's actually possible for your organization.
          </p>
          <Link 
            href="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 bg-cream-50 text-sage-900 rounded-sm hover:bg-cream-100 transition-all duration-300"
          >
            Schedule a Consultation
          </Link>
        </div>
      </FadeInSection>
    </div>
  );
}
