import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ArrowRight, BarChart3, Bot, Cloud, CheckCircle2, PlayCircle } from 'lucide-react';

const sections = [
  {
    id: 'marketing',
    title: 'Digital Marketing',
    icon: BarChart3,
    color: 'from-orange-500 to-rose-500',
    features: ['SEO Optimization', 'Performance Marketing', 'Content Creation', 'Social Media Management', 'Branding & Design', 'Influencer Marketing', 'Email Marketing', 'Funnel Building'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop'
  },
  {
    id: 'ai',
    title: 'AI Automation',
    icon: Bot,
    color: 'from-blue-500 to-indigo-500',
    features: ['AI Voice Agents', 'AI Chatbots', 'Lead Gen Automation', 'CRM Automation', 'WhatsApp Automation', 'RAG Systems', 'AI Knowledge Base', 'Document Processing AI'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2532&auto=format&fit=crop'
  },
  {
    id: 'saas',
    title: 'SaaS Products',
    icon: Cloud,
    color: 'from-emerald-500 to-teal-500',
    features: ['Hospital Management', 'Appointment Booking', 'Salon Booking', 'Accounting Software', 'Admin Dashboards', 'Custom SaaS Solutions'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2370&auto=format&fit=crop'
  }
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(sections[0].id);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-zinc-800/50 bg-zinc-950/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-xl">
              e
            </div>
            <span className="font-bold text-xl tracking-tight">eApps Global</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-zinc-300 hover:text-white" onClick={() => navigate('/login')}>
              Sign In
            </Button>
            <Button className="bg-white text-zinc-950 hover:bg-zinc-200 rounded-full px-6" onClick={() => navigate('/login')}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-zinc-950 to-zinc-950"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 leading-[1.1]">
                Transforming Businesses with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">AI, Marketing & SaaS</span>
              </h1>
              <p className="text-lg md:text-xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                The complete ecosystem for modern enterprises. Automate workflows, scale your marketing, and deploy custom SaaS solutions from a single unified platform.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="w-full sm:w-auto bg-white text-zinc-950 hover:bg-zinc-200 rounded-full h-14 px-8 text-lg font-medium" onClick={() => navigate('/login')}>
                  Get Started <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full h-14 px-8 text-lg font-medium border-zinc-800 hover:bg-zinc-900">
                  <PlayCircle className="mr-2 w-5 h-5" /> Book Demo
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive 3-Core Section */}
      <section className="py-24 bg-zinc-950 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 md:text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Our Core Pillars</h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">Everything you need to scale your business, seamlessly integrated.</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 h-[800px] lg:h-[600px]">
            {sections.map((section) => {
              const isActive = activeSection === section.id;
              const Icon = section.icon;
              
              return (
                <motion.div
                  key={section.id}
                  layout
                  onClick={() => setActiveSection(section.id)}
                  className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ease-in-out ${
                    isActive ? 'lg:flex-[3] flex-[3]' : 'lg:flex-[1] flex-[1]'
                  }`}
                  style={{
                    backgroundImage: `url(${section.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <div className={`absolute inset-0 bg-zinc-950/60 transition-opacity duration-500 ${isActive ? 'opacity-80' : 'opacity-60 hover:opacity-40'}`} />
                  <div className={`absolute inset-0 bg-gradient-to-t ${section.color} mix-blend-multiply opacity-40`} />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className={`font-bold text-white transition-all duration-500 ${isActive ? 'text-3xl lg:text-4xl' : 'text-xl lg:text-2xl'}`}>
                        {section.title}
                      </h3>
                    </div>

                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                            {section.features.map((feature, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-zinc-200">
                                <CheckCircle2 className="w-5 h-5 text-white/70" />
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                          <Button className="mt-8 bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border border-white/20 rounded-full px-8">
                            Explore {section.title}
                          </Button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
