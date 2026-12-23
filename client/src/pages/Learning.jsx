import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, TrendingUp, Target, ArrowRight, Calendar, BookOpen, Zap, BarChart3 } from 'lucide-react';
import { interviewAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const Learning = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInterviews();
  }, []);

  const fetchInterviews = async () => {
    try {
      const res = await interviewAPI.getAll();
      if (res.data.success) {
        setInterviews(res.data.interviews);
      }
    } catch (error) {
      console.error('Error fetching interviews:', error);
    }
    setLoading(false);
  };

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

  const completedCount = interviews.filter(i => i.status === 'completed').length;
  const skillsCount = user?.resume?.parsed?.skills?.length || 0;

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="font-serif text-3xl text-brand-deep-green mb-1">Learning Center</h1>
        <p className="text-brand-secondary">Track your progress and resume</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Resume Card */}
        <motion.div variants={itemVariants}>
          <Card hover className="h-full" padding="md">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-brand-light-green flex items-center justify-center text-brand-deep-green">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-medium text-brand-deep-green">Resume Status</h3>
                <p className="text-sm text-brand-muted">
                  {user?.resume?.uploaded ? 'Uploaded' : 'Not uploaded'}
                </p>
              </div>
            </div>
            <div className="w-full h-1.5 rounded-full bg-brand-light-green overflow-hidden mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: user?.resume?.uploaded ? '100%' : '0%' }}
                transition={{ duration: 0.5 }}
                className="h-full rounded-full bg-brand-forest"
              />
            </div>
            <Button
              onClick={() => navigate('/profile')}
              variant="outline"
              size="sm"
              fullWidth
            >
              {user?.resume?.uploaded ? 'Update Resume' : 'Upload Resume'}
            </Button>
          </Card>
        </motion.div>

        {/* Interviews Card */}
        <motion.div variants={itemVariants}>
          <Card hover className="h-full" padding="md">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-brand-light-green flex items-center justify-center text-brand-deep-green">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-medium text-brand-deep-green">Completed</h3>
                <p className="text-sm text-brand-muted">{completedCount} sessions</p>
              </div>
            </div>
            <div className="w-full h-1.5 rounded-full bg-brand-light-green overflow-hidden mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((completedCount / 10) * 100, 100)}%` }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-full rounded-full bg-brand-forest"
              />
            </div>
            <Button
              onClick={() => navigate('/home')}
              variant="secondary"
              size="sm"
              fullWidth
              icon={ArrowRight}
            >
              Start New
            </Button>
          </Card>
        </motion.div>

        {/* Skills Card */}
        <motion.div variants={itemVariants}>
          <Card hover className="h-full" padding="md">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-brand-light-green flex items-center justify-center text-brand-deep-green">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-medium text-brand-deep-green">Skills</h3>
                <p className="text-sm text-brand-muted">{skillsCount} detected</p>
              </div>
            </div>
            <div className="w-full h-1.5 rounded-full bg-brand-light-green overflow-hidden mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(skillsCount * 10, 100)}%` }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="h-full rounded-full bg-brand-forest"
              />
            </div>
            <Button
              onClick={() => navigate('/mock-test')}
              variant="outline"
              size="sm"
              fullWidth
              icon={ArrowRight}
            >
              Practice
            </Button>
          </Card>
        </motion.div>
      </div>

      {/* Interview History */}
      <motion.div variants={itemVariants}>
        <Card padding="md">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-brand-light-green flex items-center justify-center text-brand-deep-green">
              <BookOpen className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-xl text-brand-deep-green">Interview History</h2>
          </div>
          
          {loading ? (
            <div className="text-center py-12">
              <div className="w-10 h-10 border-2 border-brand-forest border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-brand-muted text-sm">Loading history...</p>
            </div>
          ) : interviews.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-brand-soft-border">
                    <th className="text-left py-3 px-4 text-xs uppercase tracking-widest font-semibold text-brand-muted">Date</th>
                    <th className="text-left py-3 px-4 text-xs uppercase tracking-widest font-semibold text-brand-muted">Type</th>
                    <th className="text-left py-3 px-4 text-xs uppercase tracking-widest font-semibold text-brand-muted">Round</th>
                    <th className="text-left py-3 px-4 text-xs uppercase tracking-widest font-semibold text-brand-muted">Score</th>
                    <th className="text-left py-3 px-4 text-xs uppercase tracking-widest font-semibold text-brand-muted">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {interviews.map((interview, index) => (
                    <motion.tr
                      key={interview._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-brand-soft-border hover:bg-brand-cream transition-base cursor-pointer"
                      onClick={() => {
                        if (interview.status === 'completed') {
                          navigate(`/report/${interview._id}`);
                        } else {
                          navigate(`/interview/${interview._id}`);
                        }
                      }}
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2 text-brand-secondary">
                          <Calendar className="w-4 h-4 text-brand-muted" />
                          {new Date(interview.createdAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-brand-secondary">
                        {interview.type === 'cse' ? 'CSE/IT' : `Non-CSE (${interview.stream})`}
                      </td>
                      <td className="py-4 px-4 text-brand-secondary capitalize">
                        {interview.currentRound || 'Not started'}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-1.5 rounded-full bg-brand-light-green overflow-hidden">
                            <div
                              className="h-full rounded-full bg-brand-forest"
                              style={{ width: `${Math.min(Math.round(interview.totalScore || 0), 100)}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-brand-deep-green">
                            {Math.min(Math.round(interview.totalScore || 0), 100)}%
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <Badge variant="forest" size="sm">
                          {interview.status.replace('_', ' ')}
                        </Badge>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-brand-light-green flex items-center justify-center text-brand-muted">
                <BarChart3 className="w-8 h-8" />
              </div>
              <p className="text-brand-secondary text-sm mb-4">No interviews yet. Start your first interview!</p>
              <Button
                onClick={() => navigate('/home')}
                icon={ArrowRight}
                size="sm"
              >
                Start Interview
              </Button>
            </div>
          )}
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default Learning;
