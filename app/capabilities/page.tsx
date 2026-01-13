'use client';

import AnimatedText from '@/components/AnimatedText';
import FadeInSection from '@/components/FadeInSection';
import Link from 'next/link';
import { ArrowRight, Bot, Brain, Server } from 'lucide-react';

export default function Services() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <AnimatedText 
          as="h1" 
          className="text-5xl md:text-6xl font-serif font-light text-sage-900 mb-8 text-center"
        >
          Three Core Capabilities That Solve Real Operational Challenges
        </AnimatedText>
        <p className="text-xl text-sage-700 text-center mb-24 max-w-4xl mx-auto">
          Whether you need intelligent automation, custom-built models, or enterprise infrastructure, 
          we build solutions that integrate seamlessly and deliver measurable results.
        </p>

        <FadeInSection id="automations" className="mb-32">
          <div className="flex items-center mb-8">
            <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mr-6">
              <Bot className="text-sage-900" size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-sage-900">Automations & Intelligent Agents</h2>
          </div>
          
          <p className="text-xl text-sage-700 mb-8 leading-relaxed">
            AI That Works While You Sleep
          </p>
          
          <p className="text-lg text-sage-700 leading-relaxed mb-12">
            Your team is drowning in repetitive tasks. Document processing. Customer inquiries. Data entry. 
            Appointment scheduling. These aren't strategic activities—they're operational overhead that drains 
            resources and slows growth. Our intelligent automation systems handle these tasks with superhuman speed 
            and accuracy, freeing your team to focus on high-value work that actually requires human judgment.
          </p>

          <div className="bg-cream-100 p-8 rounded-sm mb-8">
            <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-6">What We Build:</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-sage-900 mb-2">Conversational AI & Chatbots</h4>
                <p className="text-sage-700 leading-relaxed">
                  24/7 customer support that actually solves problems. Our chatbots don't just answer FAQs—they handle 
                  complex inquiries, process transactions, and escalate intelligently when human intervention is needed. 
                  One e-commerce client saw 78% autonomous resolution and a 23% conversion rate increase.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-sage-900 mb-2">Intelligent Document Processing</h4>
                <p className="text-sage-700 leading-relaxed">
                  Turn weeks of manual data entry into minutes of automated extraction. Our OCR + AI systems process 
                  invoices, contracts, medical records, and legal documents with 99.2% accuracy. An insurance operation 
                  reduced processing time from 4 days to 11 minutes.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-sage-900 mb-2">RAG Agents (Retrieval-Augmented Generation)</h4>
                <p className="text-sage-700 leading-relaxed">
                  AI that knows your operations inside and out. These agents retrieve information from your proprietary 
                  knowledge bases, internal documents, and databases to answer questions with context and accuracy. 
                  A law firm saved 18 hours per attorney per week—$340K annually.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-sage-900 mb-2">Voice AI Agents</h4>
                <p className="text-sage-700 leading-relaxed">
                  Human-like phone conversations at scale. Perfect for appointment scheduling, lead qualification, and 
                  customer service. An auto dealership doubled their conversion rate from 19% to 38%, generating $780K 
                  in additional sales.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-sage-900 mb-2">Predictive Analytics & CRM Intelligence</h4>
                <p className="text-sage-700 leading-relaxed">
                  Stop guessing which leads will close. Our AI-powered lead scoring and churn prediction systems analyze 
                  behavioral patterns to prioritize high-value opportunities. A B2B SaaS operation increased close rates 
                  from 12% to 31%, adding $1.2M in revenue.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-sage-900 text-cream-50 p-8 rounded-sm">
            <h3 className="text-xl font-serif font-semibold mb-4">Impact Summary</h3>
            <ul className="space-y-2">
              <li>• 70%+ task automation rates</li>
              <li>• 85% faster processing times</li>
              <li>• 10x productivity improvements</li>
              <li>• $100K-$600K+ annual savings per implementation</li>
            </ul>
          </div>
        </FadeInSection>

        <FadeInSection id="models" className="mb-32">
          <div className="flex items-center mb-8">
            <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mr-6">
              <Brain className="text-sage-900" size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-sage-900">Custom Model Development & Training</h2>
          </div>
          
          <p className="text-xl text-sage-700 mb-8 leading-relaxed">
            Intelligence Built for Your Industry
          </p>
          
          <p className="text-lg text-sage-700 leading-relaxed mb-12">
            Generic AI models are trained on generic data. They don't understand your industry's terminology, your 
            specific workflows, or your unique challenges. They're a starting point—not a solution. We build custom 
            AI models trained on your data, optimized for your use cases, and designed to integrate with your existing 
            systems. This isn't off-the-shelf technology adapted to your needs—it's purpose-built intelligence that 
            thinks like your best employee.
          </p>

          <div className="bg-cream-100 p-8 rounded-sm mb-8">
            <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-6">What We Build:</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-sage-900 mb-2">Custom Large Language Models</h4>
                <p className="text-sage-700 leading-relaxed">
                  Domain-specific language models that understand your industry. A pharmaceutical company reduced 
                  documentation time by 73% and errors by 89%, saving $2.3M annually. A financial services firm improved 
                  prediction accuracy by 41%, generating $4.7M in additional alpha.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-sage-900 mb-2">Computer Vision Models</h4>
                <p className="text-sage-700 leading-relaxed">
                  AI that sees what humans miss. Perfect for quality control, defect detection, inventory management, 
                  and visual inspection. A manufacturer achieved 99.4% accuracy in defect detection, saving $840K. 
                  A retail chain reduced out-of-stock situations by 68%, increasing revenue by $1.9M.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-sage-900 mb-2">Intelligent Browser Automation</h4>
                <p className="text-sage-700 leading-relaxed">
                  Vision-language models that navigate websites like humans—but 15x faster. A staffing agency reduced 
                  application time from 12 minutes to 47 seconds, processing 15K+ applications monthly and saving $420K.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-sage-900 mb-2">Predictive Maintenance Models</h4>
                <p className="text-sage-700 leading-relaxed">
                  Prevent equipment failures before they happen. Our models analyze sensor data, usage patterns, and 
                  historical failures to predict maintenance needs. A logistics company with 800 vehicles reduced 
                  breakdowns by 81%, saving $1.4M. A manufacturer prevented 34 breakdowns, avoiding $3.2M in downtime.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-sage-900 mb-2">Recommendation Engines</h4>
                <p className="text-sage-700 leading-relaxed">
                  Hyper-personalized recommendations that drive engagement and revenue. An e-commerce company increased 
                  average order value by 34% and conversion by 47%, adding $6.2M in revenue.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-sage-900 text-cream-50 p-8 rounded-sm">
            <h3 className="text-xl font-serif font-semibold mb-4">Impact Summary</h3>
            <ul className="space-y-2">
              <li>• 95%+ domain-specific accuracy</li>
              <li>• 70-85% faster task completion</li>
              <li>• 99%+ precision in specialized applications</li>
              <li>• $1M-$5M+ annual impact per model</li>
            </ul>
          </div>
        </FadeInSection>

        <FadeInSection id="infrastructure" className="mb-32">
          <div className="flex items-center mb-8">
            <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mr-6">
              <Server className="text-sage-900" size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-sage-900">Infrastructure & Deployment</h2>
          </div>
          
          <p className="text-xl text-sage-700 mb-8 leading-relaxed">
            Your Intelligence, Your Environment, Your Control
          </p>
          
          <p className="text-lg text-sage-700 leading-relaxed mb-12">
            Cloud AI services are convenient—until you need data sovereignty, sub-50ms latency, or compliance with 
            strict regulatory requirements. Then they become a liability. We build private AI infrastructure that gives 
            you complete control over your data, models, and deployment environment. Whether you need HIPAA-compliant 
            healthcare systems, GDPR-compliant European deployment, or edge computing for real-time applications, we 
            architect solutions that meet your exact requirements.
          </p>

          <div className="bg-cream-100 p-8 rounded-sm mb-8">
            <h3 className="text-2xl font-serif font-semibold text-sage-900 mb-6">What We Build:</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-semibold text-sage-900 mb-2">Private Cloud Infrastructure</h4>
                <p className="text-sage-700 leading-relaxed">
                  Self-hosted AI environments with enterprise-grade security and performance. A 12-hospital healthcare 
                  system achieved HIPAA compliance, saved $680K annually, and reduced latency by 78%. A financial 
                  services firm prevented a potential $12M+ data breach and cut latency from 340ms to 18ms.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-sage-900 mb-2">On-Premise AI Data Centers</h4>
                <p className="text-sage-700 leading-relaxed">
                  GPU clusters for intensive training and inference workloads. An automotive company with 480 GPUs 
                  reduced training time from 6 weeks to 4.5 days, saving $2.3M and accelerating development by 9 
                  months—an $18M competitive advantage.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-sage-900 mb-2">Localized Model Deployment</h4>
                <p className="text-sage-700 leading-relaxed">
                  Distributed AI systems deployed at the edge for minimal latency and complete data sovereignty. A 
                  global SaaS company serving 45 countries reduced response time from 420ms to 38ms, achieved 100% 
                  GDPR compliance, and avoided $1.2M in potential fines.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-sage-900 text-cream-50 p-8 rounded-sm">
            <h3 className="text-xl font-serif font-semibold mb-4">Impact Summary</h3>
            <ul className="space-y-2">
              <li>• 90%+ latency reduction</li>
              <li>• 100% data sovereignty and compliance</li>
              <li>• 70-85% cost savings vs. cloud alternatives</li>
              <li>• 99.9%+ uptime guarantees</li>
            </ul>
          </div>
        </FadeInSection>

        <FadeInSection className="bg-cream-100 p-12 rounded-sm text-center">
          <h2 className="text-4xl font-serif text-sage-900 mb-6">Not Sure Which Capability You Need?</h2>
          <p className="text-lg text-sage-700 mb-8 max-w-2xl mx-auto">
            Most clients need a combination of automation, custom models, and infrastructure. Let's discuss your 
            specific challenges and design a solution that fits.
          </p>
          <Link 
            href="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 bg-sage-900 text-cream-50 rounded-sm hover:bg-sage-800 transition-all duration-300 group"
          >
            Schedule a Strategy Call
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        </FadeInSection>
      </div>
    </div>
  );
}
