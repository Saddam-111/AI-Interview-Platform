import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Bot, Brain, Code2, MessageSquare, FileText, Target, TrendingUp, 
  ChevronRight, Play, BarChart3, Users, Zap
} from 'lucide-react';

const Landing = () => {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          setActiveSection(index);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } }
  };

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Questions',
      description: 'Smart question generation tailored to your profile',
    },
    {
      icon: Code2,
      title: 'Live Coding Environment',
      description: 'Real-time code execution with multiple language support',
    },
    {
      icon: MessageSquare,
      title: 'Voice & Video Analysis',
      description: 'AI analyzes your responses in real-time',
    },
    {
      icon: BarChart3,
      title: 'Detailed Analytics',
      description: 'Comprehensive reports with actionable insights',
    },
    {
      icon: FileText,
      title: 'Resume Parsing',
      description: 'AI extracts skills and generates personalized questions',
    },
    {
      icon: Target,
      title: 'Mock Interviews',
      description: 'Practice with company-specific scenarios',
    }
  ];

  const stats = [
    { value: '50K+', label: 'Interviews Conducted' },
    { value: '95%', label: 'Satisfaction Rate' },
    { value: '500+', label: 'Company Templates' },
    { value: '24/7', label: 'AI Availability' }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Software Engineer at Google',
      initials: 'SC',
      quote: 'InterviewAI helped me land my dream job. The AI feedback was incredibly insightful.'
    },
    {
      name: 'Marcus Johnson',
      role: 'Data Scientist at Meta',
      initials: 'MJ',
      quote: 'The coding environment is so realistic. Felt exactly like my real interviews.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Product Manager at Amazon',
      initials: 'ER',
      quote: 'Best investment in my career. The personalized questions made all the difference.'
    }
  ];

  return (
    <div className="min-h-screen bg-brand-cream overflow-x-hidden text-brand-primary">
      {/* Navigation Pill */}
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-[672px] px-4"
      >
        <div className="flex items-center justify-between px-6 py-4 rounded-full bg-brand-white border border-brand-soft-border shadow-sm">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-brand-forest flex items-center justify-center text-white font-bold">
              S
            </div>
            <span className="font-semibold text-brand-deep-green tracking-tight">InterviewAI</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6">
            {['Features', 'Stats', 'Testimonials'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-brand-muted hover:text-brand-forest transition-colors uppercase tracking-wide"
              >
                {item}
              </a>
            ))}
          </div>
          
          <div className="flex items-center gap-3">
            <Link 
              to="/login"
              className="text-sm text-brand-muted hover:text-brand-forest transition-colors"
            >
              Sign In
            </Link>
            <Link 
              to="/register"
              className="px-5 py-2 rounded-md text-sm font-medium bg-brand-forest text-white hover:bg-brand-deep-green transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-brand-forest/10 text-brand-forest text-sm font-medium border border-brand-forest/20 mb-4">
              <Zap className="w-4 h-4" />
              <span>AI-Powered Interview Preparation</span>
            </div>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="font-serif text-5xl md:text-7xl text-brand-deep-green leading-tight mb-6 text-balance"
          >
            Master your{' '}
            <span className="text-brand-coral">interview</span>
            <br />
            <span className="text-brand-primary">journey</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg text-brand-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Experience the future of interview preparation with AI-powered mock sessions, 
            real-time feedback, and personalized analytics.
          </motion.p>
          
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              to="/register"
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-md bg-brand-coral text-white font-medium hover:bg-[#e86e3c] transition-colors shadow-md hover:shadow-lg"
            >
              <Play className="w-5 h-5" />
              <span>Start Free Trial</span>
            </Link>
            
            <Link 
              to="/login"
              className="text-brand-deep-green hover:text-brand-coral transition-colors flex items-center gap-2 font-medium"
            >
              <span>See How It Works</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Metrics Ticker */}
      <section className="py-8 border-y border-brand-soft-border bg-brand-white">
        <div className="flex animate-ticker whitespace-nowrap">
          {[...stats, ...stats].map((stat, i) => (
            <div key={i} className="flex items-center gap-6 px-8">
              <span className="text-xs uppercase tracking-widest text-brand-muted font-semibold">
                {stat.label}
              </span>
              <span className="text-base text-brand-deep-green font-mono font-medium">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-brand-deep-green mb-4">
              Powerful Features
            </h2>
            <p className="text-brand-secondary text-lg max-w-xl mx-auto">
              Everything you need to ace your interviews
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="p-8 rounded-xl border border-brand-soft-border bg-brand-white transition-base hover:border-brand-forest hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-lg bg-brand-forest/10 flex items-center justify-center mb-6 text-brand-forest">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl text-brand-deep-green mb-3">
                  {feature.title}
                </h3>
                <p className="text-brand-secondary text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 bg-brand-offwhite">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-brand-deep-green mb-4">
              Success Stories
            </h2>
            <p className="text-brand-secondary text-lg max-w-xl mx-auto">
              Join thousands who've transformed their careers
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="p-8 rounded-xl border border-brand-soft-border bg-brand-white"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-brand-light-green flex items-center justify-center text-brand-deep-green font-semibold">
                    {testimonial.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-brand-deep-green">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-brand-muted">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                <p className="text-brand-secondary text-sm leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl text-brand-deep-green mb-6">
              Ready to{' '}
              <span className="text-brand-coral">transform</span>
              <br />
              your career?
            </h2>
            <p className="text-brand-secondary text-lg mb-10 max-w-xl mx-auto">
              Join the platform used by top professionals to prepare for their dream interviews.
            </p>
            <Link 
              to="/register"
              className="group inline-flex items-center gap-3 px-10 py-5 rounded-md bg-brand-forest text-white font-medium text-lg hover:bg-brand-deep-green transition-colors shadow-md hover:shadow-lg"
            >
              <span>Get Started Free</span>
              <ChevronRight className="w-5 h-5 text-white" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-brand-soft-border bg-brand-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-md bg-brand-forest flex items-center justify-center text-white font-bold">
                  S
                </div>
                <span className="font-semibold text-brand-deep-green tracking-tight">InterviewAI</span>
              </div>
              <p className="text-brand-muted text-sm">
                The future of interview preparation powered by artificial intelligence.
              </p>
            </div>
            
            <div>
              <h4 className="text-xs uppercase tracking-widest text-brand-muted mb-4">Product</h4>
              <div className="space-y-3">
                {['Features', 'Pricing', 'Testimonials', 'API'].map((item) => (
                  <a key={item} href="#" className="block text-brand-secondary text-sm hover:text-brand-forest transition-colors">
                    {item}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-xs uppercase tracking-widest text-brand-muted mb-4">Company</h4>
              <div className="space-y-3">
                {['About', 'Careers', 'Blog', 'Press'].map((item) => (
                  <a key={item} href="#" className="block text-brand-secondary text-sm hover:text-brand-forest transition-colors">
                    {item}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-xs uppercase tracking-widest text-brand-muted mb-4">Legal</h4>
              <div className="space-y-3">
                {['Privacy', 'Terms', 'Security'].map((item) => (
                  <a key={item} href="#" className="block text-brand-secondary text-sm hover:text-brand-forest transition-colors">
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-brand-soft-border">
            <p className="text-brand-muted text-sm">
              © 2025 InterviewAI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
