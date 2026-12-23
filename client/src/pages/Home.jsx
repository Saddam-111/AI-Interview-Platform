import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Code2, Cpu, Brain, Zap, ArrowRight, CheckCircle2, 
  MessageSquare, Target, TrendingUp, Award, Clock,
  Play, FileText, Users, Sparkles, Activity, BarChart3
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { interviewAPI } from '../utils/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(user?.role || 'cse');
  const [stream, setStream] = useState(user?.stream || '');
  const [difficulty, setDifficulty] = useState('medium');
  const [loading, setLoading] = useState(false);

  const handleStartInterview = async () => {
    setLoading(true);
    try {
      const res = await interviewAPI.start({
        type: selectedRole,
        stream: selectedRole === 'non-cse' ? stream : null,
        difficulty
      });
      if (res.data.success) {
        navigate(`/interview/${res.data.interview._id}`);
      }
    } catch (error) {
      console.error('Error starting interview:', error);
    }
    setLoading(false);
  };

  const streams = [
    { value: 'mechanical', label: 'Mechanical' },
    { value: 'civil', label: 'Civil' },
    { value: 'electrical', label: 'Electrical' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'other', label: 'Other' }
  ];

  const difficulties = [
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' }
  ];

  const quickStats = [
    { icon: Target, label: 'Practice Score', value: '78%', color: 'forest' },
    { icon: Activity, label: 'Streak', value: '5 days', color: 'forest' },
    { icon: Award, label: 'Rounds', value: '12', color: 'forest' },
    { icon: TrendingUp, label: 'Rank', value: '#42', color: 'forest' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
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
      {/* Hero Welcome Section */}
      <motion.div variants={itemVariants} className="pt-4 pb-2">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-brand-forest flex items-center justify-center text-white mb-6 shadow-sm">
            <Brain className="w-8 h-8" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl text-brand-deep-green mb-4 leading-tight">
            Welcome back,{' '}
            <span className="text-brand-coral font-semibold">{user?.name?.split(' ')[0]}</span>
          </h1>
          <p className="text-brand-secondary text-lg max-w-lg mx-auto">
            Your next interview is waiting. Let's make it count.
          </p>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-xl border border-brand-soft-border bg-brand-white"
            >
              <div className="w-10 h-10 rounded-lg bg-brand-light-green flex items-center justify-center text-brand-deep-green mb-4">
                <stat.icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-serif text-brand-deep-green">{stat.value}</p>
              <p className="text-xs uppercase tracking-widest text-brand-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interview Setup Card - Spans 2 columns */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card padding="lg">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-coral flex items-center justify-center text-white">
                  <Zap className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-2xl text-brand-deep-green">Start Your Interview</h2>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-light-green text-xs font-medium text-brand-deep-green">
                <Clock className="w-3 h-3" />
                ~45 min
              </div>
            </div>
            
            {/* Role Selection */}
            <div className="space-y-3 mb-6">
              <label className="label">Select Your Track</label>
              
              <motion.button
                onClick={() => setSelectedRole('cse')}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`w-full p-5 rounded-xl border-2 transition-base flex items-center gap-4 ${
                  selectedRole === 'cse'
                    ? 'border-brand-forest bg-brand-forest text-white'
                    : 'border-brand-soft-border text-brand-secondary hover:border-brand-muted hover:bg-brand-offwhite'
                }`}
              >
                <div className="w-14 h-14 rounded-xl bg-brand-white flex items-center justify-center shadow-sm border border-brand-soft-border">
                  <Code2 className="w-7 h-7 text-brand-forest" />
                </div>
                <div className="text-left flex-1">
                  <p className="font-serif text-lg text-brand-deep-green">CSE/IT Track</p>
                  <p className="text-sm text-brand-muted">Coding, Algorithms & Technical</p>
                </div>
                {selectedRole === 'cse' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-7 h-7 rounded-full bg-brand-coral flex items-center justify-center"
                  >
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </motion.div>
                )}
              </motion.button>

              <motion.button
                onClick={() => setSelectedRole('non-cse')}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`w-full p-5 rounded-xl border-2 transition-base flex items-center gap-4 ${
                  selectedRole === 'non-cse'
                    ? 'border-brand-forest bg-brand-forest text-white'
                    : 'border-brand-soft-border text-brand-secondary hover:border-brand-muted hover:bg-brand-offwhite'
                }`}
              >
                <div className="w-14 h-14 rounded-xl bg-brand-white flex items-center justify-center shadow-sm border border-brand-soft-border">
                  <Cpu className="w-7 h-7 text-brand-forest" />
                </div>
                <div className="text-left flex-1">
                  <p className="font-serif text-lg text-brand-deep-green">Non-CSE Track</p>
                  <p className="text-sm text-brand-muted">Core Engineering & Technical</p>
                </div>
                {selectedRole === 'non-cse' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-7 h-7 rounded-full bg-brand-coral flex items-center justify-center"
                  >
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </motion.div>
                )}
              </motion.button>
            </div>

            {/* Stream Selection */}
            {selectedRole === 'non-cse' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mb-6"
              >
                <label className="label">Select Stream</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {streams.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => setStream(s.value)}
                      className={`py-3 px-4 rounded-md border text-sm font-medium transition-base ${
                        stream === s.value
                          ? 'border-brand-forest bg-brand-forest text-white'
                          : 'border-brand-soft-border text-brand-secondary hover:bg-brand-offwhite hover:border-brand-muted'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Difficulty Selection */}
            <div className="mb-8">
              <label className="label">Difficulty Level</label>
              <div className="grid grid-cols-3 gap-3">
                {difficulties.map((d) => (
                  <button
                    key={d.value}
                    onClick={() => setDifficulty(d.value)}
                    className={`py-3 rounded-xl border-2 font-medium text-sm transition-base ${
                      difficulty === d.value
                        ? 'border-brand-forest bg-brand-forest text-white shadow-sm'
                        : 'border-brand-soft-border text-brand-secondary hover:bg-brand-offwhite hover:border-brand-muted'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Start Button */}
            <Button
              onClick={handleStartInterview}
              disabled={loading || (selectedRole === 'non-cse' && !stream)}
              variant="primary"
              size="lg"
              fullWidth
              icon={Play}
            >
              {loading ? 'Starting...' : 'Start Interview Session'}
            </Button>
          </Card>
        </motion.div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Interview Flow */}
          <motion.div variants={itemVariants}>
            <Card padding="md">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-brand-coral" />
                <h3 className="font-serif text-lg text-brand-deep-green">Interview Flow</h3>
              </div>
              
              <div className="relative">
                <div className="absolute left-2.5 top-8 bottom-8 w-[1px] bg-brand-soft-border" />
                
                {selectedRole === 'cse' ? (
                  <div className="space-y-4">
                    {[
                      { step: 1, title: 'Assessment', desc: '15 MCQ', icon: Target },
                      { step: 2, title: 'Coding', desc: '2 Problems', icon: Code2 },
                      { step: 3, title: 'HR Round', desc: 'Behavioral', icon: Users }
                    ].map((item, i) => (
                      <motion.div
                        key={item.step}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="flex items-center gap-3 pl-4"
                      >
                        <div className="w-9 h-9 rounded-full bg-brand-forest flex items-center justify-center text-white font-bold text-sm relative z-10">
                          <item.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-brand-deep-green">{item.title}</p>
                          <p className="text-xs text-brand-muted">{item.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {[
                      { step: 1, title: 'Assessment', desc: '15 MCQ', icon: Target },
                      { step: 2, title: 'Core', desc: 'Technical', icon: Cpu },
                      { step: 3, title: 'HR Round', desc: 'Behavioral', icon: Users }
                    ].map((item, i) => (
                      <motion.div
                        key={item.step}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="flex items-center gap-3 pl-4"
                      >
                        <div className="w-9 h-9 rounded-full bg-brand-forest flex items-center justify-center text-white font-bold text-sm relative z-10">
                          <item.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-brand-deep-green">{item.title}</p>
                          <p className="text-xs text-brand-muted">{item.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div variants={itemVariants}>
            <Card className="border-brand-forest/20 bg-brand-white" padding="md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-lg text-brand-deep-green">Quick Actions</h3>
                <Sparkles className="w-4 h-4 text-brand-coral" />
              </div>
              <div className="space-y-2">
                {[
                  { label: 'Practice Resume Questions', icon: FileText, path: '/mock-test' },
                  { label: 'Chat with AI Coach', icon: MessageSquare, path: '/ai-chat' },
                  { label: 'View Analytics', icon: BarChart3, path: '/dashboard' }
                ].map((action, i) => (
                  <motion.button
                    key={action.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    onClick={() => navigate(action.path)}
                    className="w-full flex items-center gap-3 p-3 rounded-md border border-brand-soft-border bg-brand-offwhite text-brand-secondary text-sm text-left transition-base hover:bg-brand-cream hover:text-brand-forest"
                  >
                    <action.icon className="w-5 h-5 text-brand-muted" />
                    <span>{action.label}</span>
                  </motion.button>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Home;
