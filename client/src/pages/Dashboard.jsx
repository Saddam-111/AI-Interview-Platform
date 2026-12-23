import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, Target, Award, Clock, BarChart3, Zap, ArrowRight, Activity } from 'lucide-react';
import { reportAPI, aiAPI } from '../utils/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const Dashboard = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState(null);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [reportsRes, insightsRes] = await Promise.all([
        reportAPI.getAll(),
        aiAPI.getInsights()
      ]);
      
      if (reportsRes.data.success) {
        setReports(reportsRes.data.reports);
        setStats(reportsRes.data.pastStats);
      }
      if (insightsRes.data.success) {
        setInsights(insightsRes.data.insights);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'forest';
    if (score >= 60) return 'muted';
    return 'coral';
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

  const StatCard = ({ icon: Icon, label, value, color, delay }) => (
    <motion.div variants={itemVariants} transition={{ delay }}>
      <Card hover padding="md">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-2xl font-serif text-brand-deep-green">{value}</p>
            <p className="text-xs uppercase tracking-widest text-brand-muted">{label}</p>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-10 h-10 border-2 border-brand-forest border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="font-serif text-3xl text-brand-deep-green mb-1">Dashboard</h1>
            <p className="text-brand-secondary">Your performance overview</p>
          </div>
          <Button 
            variant="outline"
            onClick={() => navigate('/home')}
            icon={ArrowRight}
          >
            Start New Interview
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={Activity} 
          label="Interviews" 
          value={stats?.totalInterviews || 0} 
          color="forest"
        />
        <StatCard 
          icon={TrendingUp} 
          label="Avg Score" 
          value={`${stats?.averageScore || 0}%`} 
          color="forest"
        />
        <StatCard 
          icon={Award} 
          label="Rounds" 
          value={insights?.roundsCompleted || 0} 
          color="forest"
        />
        <StatCard 
          icon={Zap} 
          label="Sessions" 
          value={insights?.totalInterviews || 0} 
          color="forest"
        />
      </div>

      {reports.length > 0 ? (
        <>
          {/* Recent Performance */}
          <motion.div variants={itemVariants}>
            <Card padding="md">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-brand-coral" />
                  <h2 className="font-serif text-xl text-brand-deep-green">Recent Performance</h2>
                </div>
                <Button 
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/learning')}
                  icon={ArrowRight}
                >
                  View All
                </Button>
              </div>
              
              <div className="space-y-3">
                {reports.slice(0, 5).map((report, index) => (
                  <motion.div
                    key={report._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => navigate(`/report/${report._id}`)}
                    className="flex items-center justify-between p-4 rounded-xl border border-brand-soft-border cursor-pointer transition-base hover:bg-brand-cream hover:border-brand-muted"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm">
                        {Math.round(report.overallScore)}
                      </div>
                      <div>
                        <p className="font-medium text-brand-deep-green">
                          {report.interviewId?.type === 'cse' ? 'CSE/IT' : `Non-CSE (${report.interviewId?.stream})`}
                        </p>
                        <p className="text-xs text-brand-muted">
                          {new Date(report.generatedAt).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-1.5 rounded-full bg-brand-light-green overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${report.overallScore}%` }}
                          transition={{ delay: 0.5, duration: 0.8 }}
                          className="h-full rounded-full bg-brand-forest"
                        />
                      </div>
                      <span className="font-bold text-brand-deep-green w-12 text-right">{Math.round(report.overallScore)}%</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Strengths & Improvements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div variants={itemVariants}>
              <Card padding="md">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-brand-light-green flex items-center justify-center text-brand-forest">
                    <TrendingUp className="w-4 h-4" />
                  </span>
                  <h3 className="font-serif text-lg text-brand-deep-green">Strengths</h3>
                </div>
                <div className="space-y-3">
                  {reports[0]?.strengths?.slice(0, 5).map((strength, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 p-3 rounded-md border border-brand-soft-border bg-brand-offwhite"
                    >
                      <div className="w-5 h-5 rounded-full bg-brand-forest/10 flex items-center justify-center">
                        <svg className="w-3 h-3 text-brand-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-brand-secondary text-sm">{strength}</span>
                    </motion.div>
                  )) || (
                    <p className="text-brand-muted text-center py-4 text-sm">Complete more interviews to see your strengths</p>
                  )}
                </div>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card padding="md">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#F3E7E5] flex items-center justify-center text-[#C0504D]">
                    <Target className="w-4 h-4" />
                  </span>
                  <h3 className="font-serif text-lg text-brand-deep-green">Areas to Improve</h3>
                </div>
                <div className="space-y-3">
                  {reports[0]?.weakAreas?.slice(0, 5).map((area, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 p-3 rounded-md border border-brand-soft-border bg-brand-offwhite"
                    >
                      <div className="w-5 h-5 rounded-full bg-[#F3E7E5] flex items-center justify-center">
                        <svg className="w-3 h-3 text-[#C0504D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <span className="text-brand-secondary text-sm">{area}</span>
                    </motion.div>
                  )) || (
                    <p className="text-brand-muted text-center py-4 text-sm">Keep practicing to identify areas for improvement</p>
                  )}
                </div>
              </Card>
            </motion.div>
          </div>
        </>
      ) : (
        <motion.div variants={itemVariants}>
          <Card className="text-center py-16" padding="xl">
            <div className="w-20 h-20 mx-auto mb-6 rounded-xl bg-brand-light-green flex items-center justify-center text-brand-deep-green">
              <BarChart3 className="w-10 h-10" />
            </div>
            <h2 className="font-serif text-2xl text-brand-deep-green mb-3">No Reports Yet</h2>
            <p className="text-brand-secondary mb-8 max-w-md mx-auto text-sm">
              Complete your first interview to see your performance analytics and track your progress.
            </p>
            <Button 
              onClick={() => navigate('/home')}
              icon={ArrowRight}
            >
              Start Your First Interview
            </Button>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Dashboard;
