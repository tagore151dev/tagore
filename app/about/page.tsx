'use client';

import AnimatedText from '@/components/AnimatedText';
import FadeInSection from '@/components/FadeInSection';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <AnimatedText 
          as="h1" 
          className="text-5xl md:text-6xl font-serif font-light text-sage-900 mb-12 text-center"
        >
          We're Not AI Enthusiasts. We're Operational Problem Solvers Who Happen to Use AI.
        </AnimatedText>

        <FadeInSection className="prose prose-lg max-w-none mb-16">
          <p className="text-lg text-sage-700 leading-relaxed mb-6">
            The AI industry has a credibility problem. Everyone promises transformation. Few deliver tangible results.
          </p>
          <p className="text-lg text-sage-700 leading-relaxed mb-6">
            We started this agency because we were tired of seeing organizations burned by AI projects that looked 
            impressive in demos but failed in production. Tired of consultants who spoke in technical jargon but 
            couldn't explain ROI. Tired of solutions that required complete operational overhauls instead of 
            integrating with existing workflows.
          </p>
          <p className="text-lg text-sage-700 leading-relaxed mb-6">
            So we built something different: an agency that measures success in dollars saved, hours reclaimed, 
            and revenue generated—not in model parameters or accuracy percentages (though ours are industry-leading).
          </p>
          <p className="text-lg text-sage-700 leading-relaxed">
            Every project we take on starts with one question: <strong>'What specific operational challenge are we solving?'</strong> 
            If we can't answer that clearly, we don't take the project.
          </p>
        </FadeInSection>

        <FadeInSection className="bg-cream-100 p-12 rounded-sm mb-16">
          <h2 className="text-4xl font-serif text-sage-900 mb-12 text-center">How We Work: Results First, Technology Second</h2>
          
          <div className="space-y-12">
            <div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-sage-900 text-cream-50 rounded-full flex items-center justify-center font-serif text-xl mr-6">
                  1
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-3">Diagnose the Real Problem</h3>
                  <p className="text-sage-700 leading-relaxed">
                    Most organizations think they need AI. What they actually need is a solution to a specific operational 
                    bottleneck. We spend time understanding your workflows, pain points, and success metrics before 
                    recommending any technology.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-sage-900 text-cream-50 rounded-full flex items-center justify-center font-serif text-xl mr-6">
                  2
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-3">Build for Your Reality</h3>
                  <p className="text-sage-700 leading-relaxed">
                    We don't force you to adapt to our solutions. We build systems that integrate with your existing 
                    infrastructure, train on your actual data, and work within your operational constraints. Whether 
                    that's HIPAA compliance, legacy systems, or distributed teams.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-sage-900 text-cream-50 rounded-full flex items-center justify-center font-serif text-xl mr-6">
                  3
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-3">Measure What Matters</h3>
                  <p className="text-sage-700 leading-relaxed">
                    Every implementation comes with clear KPIs tied to measurable outcomes. Time saved. Costs reduced. 
                    Revenue increased. Error rates decreased. We track these metrics from day one and optimize until 
                    you hit your targets.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeInSection>

        <FadeInSection className="mb-16">
          <h2 className="text-4xl font-serif text-sage-900 mb-12 text-center">Why Clients Choose Us Over Larger Consultancies</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-cream-50 p-8 rounded-sm">
              <h3 className="text-xl font-serif font-semibold text-sage-900 mb-3">No Vendor Lock-In</h3>
              <p className="text-sage-700 leading-relaxed">
                We build solutions you own. Your data, your models, your infrastructure. We're not interested in 
                creating dependency—we're interested in creating capability.
              </p>
            </div>

            <div className="bg-cream-50 p-8 rounded-sm">
              <h3 className="text-xl font-serif font-semibold text-sage-900 mb-3">Industry-Specific Expertise</h3>
              <p className="text-sage-700 leading-relaxed">
                We don't do generic AI. Our models are trained on your domain, understand your terminology, and solve 
                your specific challenges. A healthcare AI shouldn't think like a retail AI.
              </p>
            </div>

            <div className="bg-cream-50 p-8 rounded-sm">
              <h3 className="text-xl font-serif font-semibold text-sage-900 mb-3">Implementation, Not Just Strategy</h3>
              <p className="text-sage-700 leading-relaxed">
                We're not consultants who hand you a roadmap and disappear. We build, deploy, train your team, and 
                stick around until it's running smoothly.
              </p>
            </div>

            <div className="bg-cream-50 p-8 rounded-sm">
              <h3 className="text-xl font-serif font-semibold text-sage-900 mb-3">Transparent ROI</h3>
              <p className="text-sage-700 leading-relaxed">
                Every project includes detailed cost-benefit analysis. You'll know exactly what you're spending and 
                what you're getting back—before we write a single line of code.
              </p>
            </div>
          </div>
        </FadeInSection>

        <FadeInSection className="bg-sage-900 text-cream-50 p-12 rounded-sm mb-16">
          <h2 className="text-4xl font-serif mb-6 text-center">Built by Engineers Who Understand Operations</h2>
          <p className="text-lg text-cream-200 leading-relaxed max-w-3xl mx-auto text-center">
            Our team combines deep technical expertise in machine learning, computer vision, and natural language 
            processing with real-world operational experience. We've worked in the industries we serve. We understand 
            that a 99% accurate model that takes 10 seconds to respond is useless if your customers need answers in 
            2 seconds.
          </p>
          <p className="text-lg text-cream-200 leading-relaxed max-w-3xl mx-auto text-center mt-6">
            We speak both languages: the technical language of AI development and the operational language of P&L 
            statements, workflow efficiency, and competitive advantage.
          </p>
          <div className="mt-8 text-center">
            <a 
              href="/resume.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-cream-50 text-sage-900 rounded-sm hover:bg-cream-100 transition-all duration-300 text-sm font-medium"
            >
              View Founder's Resume
            </a>
          </div>
        </FadeInSection>

        <FadeInSection className="text-center">
          <h2 className="text-4xl font-serif text-sage-900 mb-6">Let's Talk About Your Challenges</h2>
          <p className="text-lg text-sage-700 mb-8">No sales pitch. No obligation. Just a conversation about what's possible.</p>
          <Link 
            href="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 bg-sage-900 text-cream-50 rounded-sm hover:bg-sage-800 transition-all duration-300 group"
          >
            Get in Touch
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        </FadeInSection>
      </div>
    </div>
  );
}
