import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Building2, FileText, CheckCircle2, Zap, ArrowRight, AlertTriangle } from 'lucide-react';
import { aiAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const MockTest = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [config, setConfig] = useState({
    type: 'role-based',
    role: '',
    difficulty: 'medium',
    company: '',
    resumeBased: false
  });
  const [loading, setLoading] = useState(false);

  const handleStart = async () => {
    setLoading(true);
    try {
      const res = await aiAPI.mockTest({
        type: config.type,
        role: config.role,
        difficulty: config.difficulty,
        company: config.company,
        resumeBased: config.resumeBased
      });
      
      if (res.data.success) {
        navigate('/home', { state: { mockTest: res.data.questions, config: config } });
      }
    } catch (error) {
      console.error('Error starting mock test:', error);
    }
    setLoading(false);
  };

  const testTypes = [
    { value: 'role-based', label: 'Role-based', icon: Target, description: 'Questions based on target job role', color: 'forest' },
    { value: 'resume-based', label: 'Resume-based', icon: FileText, description: 'Questions from your uploaded resume', color: 'forest' },
    { value: 'company-based', label: 'Company-based', icon: Building2, description: 'Specific company questions', color: 'forest' }
  ];

  const roles = [
    'Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
    'Data Scientist', 'DevOps Engineer', 'QA Engineer', 'Mobile Developer', 'ML Engineer'
  ];

  const difficulties = [
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="font-serif text-3xl text-brand-deep-green mb-1">Mock Test</h1>
        <p className="text-brand-secondary">Choose your test type and start practicing</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-6">
          {/* Test Type Selection */}
          <motion.div variants={itemVariants}>
            <Card padding="md">
              <div className="flex items-center gap-2 mb-6">
                <Zap className="w-5 h-5 text-brand-coral" />
                <h2 className="font-serif text-xl text-brand-deep-green">Test Type</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {testTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setConfig({ ...config, type: type.value, resumeBased: type.value === 'resume-based' })}
                    className={`p-5 rounded-xl border-2 text-left transition-base ${
                      config.type === type.value
                        ? 'border-brand-forest bg-brand-forest text-white'
                        : 'border-brand-soft-border text-brand-secondary hover:bg-brand-offwhite hover:border-brand-muted'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${
                      config.type === type.value ? 'bg-brand-white text-brand-forest' : 'bg-brand-light-green text-brand-deep-green'
                    }`}>
                      <type.icon className="w-6 h-6" />
                    </div>
                    <p className="font-medium text-brand-deep-green">{type.label}</p>
                    <p className="text-xs text-brand-muted mt-1">{type.description}</p>
                  </button>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Configuration */}
          {config.type !== 'resume-based' && (
            <motion.div variants={itemVariants}>
              <Card padding="md">
                <h2 className="font-serif text-lg text-brand-deep-green mb-6">Configuration</h2>
                
                {config.type === 'role-based' && (
                  <div className="mb-6">
                    <label className="label">Target Role</label>
                    <select
                      value={config.role}
                      onChange={(e) => setConfig({ ...config, role: e.target.value })}
                      className="input-field"
                    >
                      <option value="" className="text-brand-muted">Select a role</option>
                      {roles.map(role => (
                        <option key={role} value={role} className="text-brand-primary">{role}</option>
                      ))}
                    </select>
                  </div>
                )}

                {config.type === 'company-based' && (
                  <div className="mb-6">
                    <label className="label">Target Company</label>
                    <input
                      type="text"
                      value={config.company}
                      onChange={(e) => setConfig({ ...config, company: e.target.value })}
                      placeholder="e.g., Google, Microsoft, Amazon"
                      className="input-field"
                    />
                  </div>
                )}

                <div>
                  <label className="label">Difficulty</label>
                  <div className="grid grid-cols-3 gap-3">
                    {difficulties.map((d) => (
                      <button
                        key={d.value}
                        onClick={() => setConfig({ ...config, difficulty: d.value })}
                        className={`py-3 rounded-xl border-2 font-medium text-sm transition-base ${
                          config.difficulty === d.value
                            ? 'border-brand-forest bg-brand-forest text-white shadow-sm'
                            : 'border-brand-soft-border text-brand-secondary hover:bg-brand-offwhite hover:border-brand-muted'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Resume Warning */}
          {config.type === 'resume-based' && !user?.resume?.uploaded && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-xl border border-[#E3CFC7] bg-[#F3E7E5]"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#C0504D]/10 flex items-center justify-center text-[#C0504D]">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-medium text-[#C0504D]">Resume Not Uploaded</h3>
                  <p className="text-sm text-brand-secondary">Upload your resume in Profile to use resume-based tests</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Start Button */}
          <motion.div variants={itemVariants}>
            <Button
              onClick={handleStart}
              disabled={loading || (config.type === 'resume-based' && !user?.resume?.uploaded) || (config.type === 'role-based' && !config.role)}
              variant="primary"
              size="lg"
              fullWidth
              icon={ArrowRight}
            >
              {loading ? 'Starting...' : 'Start Mock Test'}
            </Button>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4 lg:col-span-4">
          {/* What to Expect */}
          <motion.div variants={itemVariants}>
            <Card padding="md">
              <h3 className="font-medium text-brand-deep-green mb-4">What to Expect</h3>
              <div className="space-y-3">
                {[
                  '15 Multiple Choice Questions',
                  'Timed Assessment',
                  'AI-Generated Questions',
                  'Detailed Explanations'
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand-forest" />
                    <span className="text-brand-secondary text-sm">{item}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* AI Powered Card */}
          <motion.div variants={itemVariants}>
            <Card className="border-brand-forest/20 bg-brand-white" padding="md">
              <div className="flex items-center gap-3 mb-3">
                <Zap className="w-5 h-5 text-brand-forest" />
                <h3 className="font-medium text-brand-deep-green">AI-Powered</h3>
              </div>
              <p className="text-sm text-brand-secondary">
                Questions are generated based on your selected criteria and updated regularly
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default MockTest;
