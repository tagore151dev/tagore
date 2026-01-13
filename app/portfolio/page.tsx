'use client';

import { useState } from 'react';
import AnimatedText from '@/components/AnimatedText';
import FadeInSection from '@/components/FadeInSection';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const caseStudies = [
  {
    id: 1,
    industry: 'Legal',
    title: 'RAG Agent Saves Law Firm $340K Annually',
    challenge: 'A mid-sized law firm was spending 18+ hours per attorney per week searching through case files, precedents, and internal documents.',
    solution: 'Built a Retrieval-Augmented Generation (RAG) agent trained on the firm&apos;s proprietary knowledge base.',
    results: ['18 hours per week saved per attorney', '$340K in annual cost savings', '34% improvement in research accuracy', '85% faster information retrieval'],
    category: 'automation'
  },
  {
    id: 2,
    industry: 'Insurance',
    title: 'Document Processing Reduced from 4 Days to 11 Minutes',
    challenge: 'An insurance organization was manually processing thousands of claims documents, creating massive bottlenecks.',
    solution: 'Deployed OCR + AI system for automated document extraction and processing.',
    results: ['Processing time: 4 days → 11 minutes', '99.2% accuracy rate', '70% reduction in operational costs', '5x increase in throughput'],
    category: 'automation'
  },
  {
    id: 3,
    industry: 'E-commerce',
    title: 'Conversational AI Increases Conversion by 23%',
    challenge: 'E-commerce operation struggled with customer support volume and low conversion rates.',
    solution: 'Implemented intelligent chatbot handling complex inquiries and transactions autonomously.',
    results: ['78% autonomous resolution rate', '23% conversion rate increase', '24/7 customer support', '$450K additional revenue'],
    category: 'automation'
  },
  {
    id: 4,
    industry: 'Automotive',
    title: 'Voice AI Doubles Dealership Conversion Rate',
    challenge: 'Auto dealership missing leads due to limited phone capacity during peak hours.',
    solution: 'Deployed voice AI agents for appointment scheduling and lead qualification.',
    results: ['Conversion rate: 19% → 38%', '$780K in additional sales', '100% call coverage', '3-minute average call time'],
    category: 'automation'
  },
  {
    id: 5,
    industry: 'Healthcare',
    title: 'Custom LLM Saves Pharmaceutical Organization $2.3M',
    challenge: 'Pharmaceutical organization faced slow, error-prone documentation processes.',
    solution: 'Built domain-specific language model trained on medical terminology and protocols.',
    results: ['73% reduction in documentation time', '89% fewer errors', '$2.3M annual savings', 'HIPAA compliant'],
    category: 'models'
  },
  {
    id: 6,
    industry: 'Manufacturing',
    title: 'Computer Vision Achieves 99.4% Defect Detection',
    challenge: 'Manufacturer struggled with quality control and high defect rates.',
    solution: 'Deployed computer vision models for automated visual inspection.',
    results: ['99.4% detection accuracy', '$840K in savings', '68% reduction in defects', 'Real-time monitoring'],
    category: 'models'
  },
  {
    id: 7,
    industry: 'Logistics',
    title: 'Predictive Maintenance Prevents $3.2M in Downtime',
    challenge: 'Logistics operation with 800 vehicles experiencing frequent unexpected breakdowns.',
    solution: 'Built predictive maintenance models analyzing sensor data and usage patterns.',
    results: ['81% reduction in breakdowns', '$1.4M in maintenance savings', '$3.2M downtime prevented', '95% prediction accuracy'],
    category: 'models'
  },
  {
    id: 8,
    industry: 'E-commerce',
    title: 'Recommendation Engine Adds $6.2M in Revenue',
    challenge: 'E-commerce platform had generic product recommendations with low engagement.',
    solution: 'Created hyper-personalized recommendation engine using collaborative filtering and deep learning.',
    results: ['34% increase in average order value', '47% conversion improvement', '$6.2M additional revenue', '52% higher engagement'],
    category: 'models'
  },
  {
    id: 9,
    industry: 'Healthcare',
    title: 'Private Cloud Infrastructure Achieves HIPAA Compliance',
    challenge: '12-hospital healthcare system needed data sovereignty and regulatory compliance.',
    solution: 'Architected private cloud AI infrastructure with enterprise-grade security.',
    results: ['100% HIPAA compliance', '$680K annual savings vs cloud', '78% latency reduction', '99.9% uptime'],
    category: 'infrastructure'
  },
  {
    id: 10,
    industry: 'Automotive',
    title: 'On-Premise GPU Cluster Accelerates Development by 9 Months',
    challenge: 'Automotive organization faced slow AI model training cycles limiting innovation.',
    solution: 'Deployed 480-GPU on-premise data center for intensive training workloads.',
    results: ['Training time: 6 weeks → 4.5 days', '$2.3M in savings', '9-month development acceleration', '$18M competitive advantage'],
    category: 'infrastructure'
  },
  {
    id: 11,
    industry: 'SaaS',
    title: 'Edge Deployment Reduces Latency by 90%',
    challenge: 'Global SaaS operation serving 45 countries struggled with high latency and compliance.',
    solution: 'Implemented distributed AI systems at 28 edge locations worldwide.',
    results: ['Response time: 420ms → 38ms', '100% GDPR compliance', '$1.2M in fines avoided', '34% efficiency improvement'],
    category: 'infrastructure'
  },
];

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const filteredStudies = filter === 'all' 
    ? caseStudies 
    : caseStudies.filter(study => study.category === filter);

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedText 
          as="h1" 
          className="text-5xl md:text-6xl font-serif font-light text-sage-900 mb-8 text-center"
        >
          Real Projects. Real Results. Real ROI.
        </AnimatedText>
        <p className="text-xl text-sage-700 text-center mb-16 max-w-3xl mx-auto">
          See how we&apos;ve helped organizations across industries deploy AI that delivers measurable impact.
        </p>

        <FadeInSection className="mb-16">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-sm transition-all duration-300 ${
                filter === 'all' 
                  ? 'bg-sage-900 text-cream-50' 
                  : 'bg-cream-100 text-sage-900 hover:bg-cream-200'
              }`}
            >
              All Industries
            </button>
            <button
              onClick={() => setFilter('automation')}
              className={`px-6 py-2 rounded-sm transition-all duration-300 ${
                filter === 'automation' 
                  ? 'bg-sage-900 text-cream-50' 
                  : 'bg-cream-100 text-sage-900 hover:bg-cream-200'
              }`}
            >
              Automations & Agents
            </button>
            <button
              onClick={() => setFilter('models')}
              className={`px-6 py-2 rounded-sm transition-all duration-300 ${
                filter === 'models' 
                  ? 'bg-sage-900 text-cream-50' 
                  : 'bg-cream-100 text-sage-900 hover:bg-cream-200'
              }`}
            >
              Custom Models
            </button>
            <button
              onClick={() => setFilter('infrastructure')}
              className={`px-6 py-2 rounded-sm transition-all duration-300 ${
                filter === 'infrastructure' 
                  ? 'bg-sage-900 text-cream-50' 
                  : 'bg-cream-100 text-sage-900 hover:bg-cream-200'
              }`}
            >
              Infrastructure
            </button>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStudies.map((study, index) => (
            <FadeInSection key={study.id} delay={index * 0.1}>
              <div className="bg-cream-50 rounded-sm overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                <div className="p-6 flex-grow">
                  <div className="inline-block px-3 py-1 bg-sage-100 text-sage-900 text-sm rounded-sm mb-4">
                    {study.industry}
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-sage-900 mb-3">
                    {study.title}
                  </h3>
                  <p className="text-sm text-sage-700 mb-4 leading-relaxed">
                    <strong>Challenge:</strong> {study.challenge}
                  </p>
                  <p className="text-sm text-sage-700 mb-4 leading-relaxed">
                    <strong>Solution:</strong> {study.solution}
                  </p>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-sage-900">Results:</p>
                    <ul className="text-sm text-sage-700 space-y-1">
                      {study.results.map((result, i) => (
                        <li key={i}>• {result}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <Link 
                    href="/contact" 
                    className="text-sage-900 font-medium hover:underline inline-flex items-center text-sm"
                  >
                    Discuss Your Project <ArrowRight className="ml-2" size={16} />
                  </Link>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection className="mt-24 bg-sage-900 text-cream-50 p-12 rounded-sm text-center">
          <h2 className="text-4xl font-serif mb-6">Ready to See Similar Results?</h2>
          <p className="text-xl text-cream-200 mb-8 max-w-2xl mx-auto">
            Every project starts with understanding your unique challenges. Let&apos;s discuss what&apos;s possible for your organization.
          </p>
          <Link 
            href="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 bg-cream-50 text-sage-900 rounded-sm hover:bg-cream-100 transition-all duration-300"
          >
            Start a Conversation
          </Link>
        </FadeInSection>
      </div>
    </div>
  );
}
