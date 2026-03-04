import React from 'react';
import { ArrowRight, Download, Code, Server, Brain, Zap, Cpu, Database, Cloud, GitBranch, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollAnimatedSection from '../components/ScrollAnimatedSection';
import { useParallaxEffect } from '../hooks/useScrollAnimation';
import TechSVGAnimations from '../components/TechSVGAnimations';

const Home: React.FC = () => {
  const parallaxOffset = useParallaxEffect(0.3);

  const techIcons = [
    { icon: Server, label: 'DevOps', delay: '0s' },
    { icon: Database, label: 'MLOps', delay: '0.2s' },
    { icon: Cpu, label: 'AI/ML', delay: '0.4s' },
    { icon: Zap, label: 'Quantum ML', delay: '0.6s' },
  ];

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: '#', label: 'Email' },
  ];

  const features = [
    {
      icon: Server,
      title: 'DevOps Excellence',
      description: 'Automated CI/CD pipelines, infrastructure as code, and cloud-native solutions.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Brain,
      title: 'MLOps Innovation',
      description: 'End-to-end ML pipelines, model deployment, and monitoring at scale.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Zap,
      title: 'AI/ML Solutions',
      description: 'Advanced machine learning models and artificial intelligence applications.',
      gradient: 'from-green-500 to-teal-500',
    },
    {
      icon: Cpu,
      title: 'Quantum ML',
      description: 'Exploring quantum computing applications in machine learning.',
      gradient: 'from-orange-500 to-red-500',
    }
  ];

  const techStack = [
    { icon: Server, name: 'DevOps', color: 'text-blue-500' },
    { icon: Database, name: 'Databases', color: 'text-green-500' },
    { icon: Cloud, name: 'Cloud', color: 'text-purple-500' },
    { icon: GitBranch, name: 'Version Control', color: 'text-orange-500' },
    { icon: Brain, name: 'AI/ML', color: 'text-pink-500' },
    { icon: Cpu, name: 'Quantum', color: 'text-cyan-500' },
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative">
        {/* Floating Tech Icons with Parallax */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <TechSVGAnimations />
          {techStack.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div
                key={index}
                className={`absolute animate-float opacity-20 ${tech.color}`}
                style={{
                  left: `${10 + (index * 15)}%`,
                  top: `${20 + (index * 10)}%`,
                  transform: `translateY(${parallaxOffset * (index + 1) * 0.1}px)`,
                  animationDelay: `${index * 0.5}s`,
                  animationDuration: `${3 + (index * 0.5)}s`
                }}
              >
                <Icon size={32} />
              </div>
            );
          })}
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <ScrollAnimatedSection animation="fade-in" duration={800} triggerOnce={false}>
            <div className="mb-8">
              <div className="inline-flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-primary-100/80 to-quantum-100/80 dark:from-primary-900/30 dark:to-quantum-900/30 backdrop-blur-sm rounded-full border border-primary-200/50 dark:border-primary-700/50 mb-6">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-primary-700 dark:text-primary-300">Available for opportunities</span>
              </div>
            </div>
          </ScrollAnimatedSection>

          <ScrollAnimatedSection animation="slide-up" delay={200} duration={1000} triggerOnce={false}>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
              Hi, I'm{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-primary-600 via-quantum-600 to-neural-600 bg-clip-text text-transparent animate-gradient-x">
                  DevOps Pro
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600/20 via-quantum-600/20 to-neural-600/20 blur-2xl animate-pulse"></div>
              </span>
            </h1>
          </ScrollAnimatedSection>
          
          <ScrollAnimatedSection animation="slide-up" delay={400} duration={1000} triggerOnce={false}>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Passionate about building scalable infrastructure, ML pipelines, and exploring the intersection of{' '}
              <span className="font-semibold text-primary-600 dark:text-primary-400 relative">
                DevOps
                <div className="absolute inset-0 bg-primary-600/10 blur-lg rounded"></div>
              </span>,{' '}
              <span className="font-semibold text-quantum-600 dark:text-quantum-400 relative">
                MLOps
                <div className="absolute inset-0 bg-quantum-600/10 blur-lg rounded"></div>
              </span>, and{' '}
              <span className="font-semibold text-neural-600 dark:text-neural-400 relative">
                Quantum ML
                <div className="absolute inset-0 bg-neural-600/10 blur-lg rounded"></div>
              </span>
            </p>
          </ScrollAnimatedSection>

          {/* Tech Icons Section */}
          <ScrollAnimatedSection animation="scale-in" delay={600} duration={800} triggerOnce={false}>
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              {techIcons.map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={index}
                    className="group flex flex-col items-center space-y-2 p-4 glass-card rounded-2xl hover:scale-110 transition-all duration-500"
                    style={{ animationDelay: tech.delay }}
                  >
                    <div className="w-12 h-12 bg-slate-600 dark:bg-slate-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-slate-600 dark:group-hover:text-slate-400 transition-colors duration-300">
                      {tech.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </ScrollAnimatedSection>
          
          <ScrollAnimatedSection animation="scale-in" delay={800} duration={800} triggerOnce={false}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Link
                to="/projects"
                className="group px-8 py-4 bg-gradient-to-r from-primary-600 to-quantum-600 text-white rounded-xl font-medium hover:shadow-neon hover:scale-105 transition-all duration-300 flex items-center space-x-2 backdrop-blur-sm border border-primary-500/20"
              >
                <span>View My Work</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <button className="group px-8 py-4 border-2 border-primary-600/50 dark:border-primary-400/50 text-primary-600 dark:text-primary-400 rounded-xl font-medium hover:bg-primary-50/50 dark:hover:bg-primary-900/20 hover:scale-105 transition-all duration-300 flex items-center space-x-2 backdrop-blur-sm hover:border-primary-600 dark:hover:border-primary-400 hover:shadow-neon">
                <Download size={18} className="group-hover:animate-bounce" />
                <span>Download CV</span>
              </button>
            </div>
          </ScrollAnimatedSection>

            {/* Social Links */}
            <ScrollAnimatedSection animation="fade-in" delay={1000} triggerOnce={false}>
              <div className="flex justify-center space-x-6 mb-16">
                {[
                  { 
                    icon: Github, 
                    href: '#', 
                    label: 'GitHub', 
                    hoverClasses: 'hover:bg-black/10 dark:hover:bg-white/10 hover:text-black dark:hover:text-white hover:shadow-[0_0_20px_rgba(0,0,0,0.3)] dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                  },
                  { 
                    icon: Linkedin, 
                    href: '#', 
                    label: 'LinkedIn', 
                    hoverClasses: 'hover:bg-blue-600/20 hover:text-blue-600 dark:hover:bg-blue-400/20 dark:hover:text-blue-300 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] dark:hover:shadow-[0_0_20px_rgba(96,165,250,0.6)]'
                  },
                  { 
                    icon: Mail, 
                    href: '#', 
                    label: 'Email', 
                    hoverClasses: 'hover:bg-red-600/20 hover:text-red-600 dark:hover:bg-red-400/20 dark:hover:text-red-300 hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] dark:hover:shadow-[0_0_20px_rgba(248,113,113,0.6)]'
                  },
                  { 
                    icon: Twitter, 
                    href: '#', 
                    label: 'Twitter', 
                    hoverClasses: 'hover:bg-blue-400/20 hover:text-blue-400 dark:hover:bg-blue-300/20 dark:hover:text-blue-200 hover:shadow-[0_0_20px_rgba(96,165,250,0.4)] dark:hover:shadow-[0_0_20px_rgba(147,197,253,0.6)]'
                  }
                ].map(({ icon: Icon, href, label, hoverClasses }, index) => (
                  <a
                    key={index}
                    href={href}
                    className={`group p-4 glass-card rounded-xl text-gray-600 dark:text-gray-400 ${hoverClasses} hover:scale-110 transition-all duration-300`}
                    title={label}
                  >
                    <Icon size={24} className="group-hover:rotate-12 transition-transform duration-300" />
                  </a>
                ))}
              </div>
            </ScrollAnimatedSection>

          {/* Floating Animation with Glassmorphism */}
          <ScrollAnimatedSection animation="fade-in" delay={1200} triggerOnce={false}>
            <div className="animate-float">
              <div className="w-32 h-32 mx-auto bg-gradient-to-r from-primary-500/30 to-quantum-500/30 rounded-full blur-2xl backdrop-blur-sm"></div>
            </div>
          </ScrollAnimatedSection>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimatedSection animation="slide-up" threshold={0.2} triggerOnce={false}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                My Expertise
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Combining cutting-edge technologies to deliver innovative solutions
              </p>
            </div>
          </ScrollAnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <ScrollAnimatedSection
                  key={index}
                  animation="slide-up"
                  delay={index * 150}
                  threshold={0.1}
                  triggerOnce={false}
                >
                  <div className="group p-8 glass-card rounded-2xl hover:scale-105 transition-all duration-500">
                    <div className="relative w-16 h-16 rounded-xl bg-slate-600 dark:bg-slate-500 p-4 mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-full h-full text-white" />
                      <div className="absolute inset-0 bg-slate-600 dark:bg-slate-500 rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-slate-600 dark:group-hover:text-slate-400 transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </ScrollAnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section with Enhanced Glassmorphism */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 group p-8 glass-card backdrop-blur-sm"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '50+', label: 'Projects Completed', icon: Code },
              { number: '3+', label: 'Years Experience', icon: Server },
              { number: '10+', label: 'Technologies', icon: Brain },
              { number: '24/7', label: 'Learning Mode', icon: Zap }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <ScrollAnimatedSection
                  key={index}
                  animation="scale-in"
                  delay={index * 100}
                  threshold={0.3}
                  triggerOnce={false}
                >
                  <div className="group p-6 glass-card rounded-2xl hover:scale-105 transition-all duration-300">
                    <div className="mb-4">
                      <Icon className="w-8 h-8 mx-auto text-slate-600 dark:text-slate-400 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="text-4xl md:text-5xl font-bold text-slate-700 dark:text-slate-300 mb-2 group-hover:scale-110 transition-transform duration-300">
                      {stat.number}
                    </div>
                    <div className="text-gray-600 dark:text-gray-300 font-medium">
                      {stat.label}
                    </div>
                  </div>
                </ScrollAnimatedSection>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;