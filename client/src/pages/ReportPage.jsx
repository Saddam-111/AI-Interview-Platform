import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Clock, Shield, Eye, MessageSquare, TrendingUp, 
  AlertTriangle, CheckCircle2, BookOpen, MessageCircle, PlayCircle, 
  Target, Award, BarChart3
} from 'lucide-react';
import { reportAPI } from '../utils/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const ReportPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReport();
  }, [id]);

  const fetchReport = async () => {
    try {
      let res = await reportAPI.get(id);
      if (!res.data.success) {
        res = await reportAPI.generate(id);
      }
      if (res.data.success) {
        setReport(res.data.report || res.data);
      }
    } catch (error) {
      console.error('Error fetching report:', error);
    }
    setLoading(false);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return { bg: 'brand-forest', text: 'text-brand-deep-green', bar: 'bg-brand-forest' };
    if (score >= 60) return { bg: 'brand-light-green', text: 'text-brand-deep-green', bar: 'bg-brand-forest' };
    return { bg: '#F3E7E5', text: 'text-[#C0504D]', bar: 'bg-[#C0504D]' };
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Needs Work';
    return 'Poor';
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-10 h-10 border-2 border-brand-forest border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-brand-secondary text-sm mb-4">Report not found</p>
          <Button 
            onClick={() => navigate('/dashboard')}
            variant="outline"
          >
            Go to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const scoreStyle = getScoreColor(report.overallScore);

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Back Button */}
      <motion.div variants={itemVariants}>
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-sm font-medium text-brand-secondary hover:text-brand-forest transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>
      </motion.div>

      {/* Main Score Card */}
      <motion.div variants={itemVariants}>
        <Card className="relative overflow-hidden" padding="lg">
          <div className="relative">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6">
              <div>
                <h1 className="font-serif text-3xl text-brand-deep-green">Interview Report</h1>
                <p className="text-brand-secondary mt-1 text-sm">
                  {new Date(report.generatedAt).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              <div className="text-center md:text-right">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={`inline-flex items-center justify-center w-24 h-24 rounded-2xl ${scoreStyle.bg} text-white mb-3 shadow-sm`}
                >
                  <span className="text-4xl font-serif">{Math.round(report.overallScore)}</span>
                </motion.div>
                <Badge variant={scoreStyle.bg === 'brand-forest' ? 'forest' : scoreStyle.bg === 'brand-light-green' ? 'light' : 'coral'} size="sm">
                  {getScoreLabel(report.overallScore)}
                </Badge>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 rounded-full bg-brand-light-green overflow-hidden mb-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${report.overallScore}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full rounded-full bg-brand-forest"
              />
            </div>
            <div className="flex justify-between text-xs text-brand-muted">
              <span>Overall Score</span>
              <span>{Math.round(report.overallScore)}%</span>
            </div>
          </div>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Round Breakdown */}
        <motion.div variants={itemVariants} className="lg:col-span-8">
          <Card padding="md">
            <div className="flex items-center gap-2 mb-6">
              <Target className="w-5 h-5 text-brand-coral" />
              <h2 className="font-serif text-xl text-brand-deep-green">Round Breakdown</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Assessment */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="p-4 rounded-xl border border-brand-soft-border bg-brand-offwhite"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="font-medium text-brand-deep-green text-sm">Assessment</span>
                  <span className="text-2xl font-serif text-brand-deep-green">{Math.round(report.roundBreakdown.assessment?.score || 0)}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-brand-light-green overflow-hidden mb-2">
                  <div className="h-full rounded-full bg-brand-forest" style={{ width: `${report.roundBreakdown.assessment?.score || 0}%` }} />
                </div>
                <p className="text-xs text-brand-muted">
                  {report.roundBreakdown.assessment?.correctAnswers || 0}/15 correct
                </p>
              </motion.div>

              {/* Coding/Core */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="p-4 rounded-xl border border-brand-soft-border bg-brand-offwhite"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="font-medium text-brand-deep-green text-sm">
                    {report.roundBreakdown.coding ? 'Coding' : 'Core'}
                  </span>
                  <span className="text-2xl font-serif text-brand-deep-green">
                    {Math.round((report.roundBreakdown.coding?.score || report.roundBreakdown.core?.score || 0))}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-brand-light-green overflow-hidden mb-2">
                  <div className="h-full rounded-full bg-brand-forest" style={{ width: `${report.roundBreakdown.coding?.score || report.roundBreakdown.core?.score || 0}%` }} />
                </div>
                <p className="text-xs text-brand-muted">
                  {report.roundBreakdown.coding?.solved || report.roundBreakdown.core?.totalQuestions || 0} questions
                </p>
              </motion.div>

              {/* HR Round */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="p-4 rounded-xl border border-brand-soft-border bg-brand-offwhite md:col-span-2"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="font-medium text-brand-deep-green text-sm">HR Round</span>
                  <span className="text-2xl font-serif text-brand-deep-green">{Math.round(report.roundBreakdown.hr?.score || 0)}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-brand-light-green overflow-hidden mb-2">
                  <div className="h-full rounded-full bg-brand-forest" style={{ width: `${report.roundBreakdown.hr?.score || 0}%` }} />
                </div>
                <p className="text-xs text-brand-muted">
                  Confidence: {Math.round(report.roundBreakdown.hr?.confidence || 0)}%
                </p>
              </motion.div>
            </div>
          </Card>
        </motion.div>

        {/* Sidebar Stats */}
        <div className="space-y-4 lg:col-span-4">
          <motion.div variants={itemVariants}>
            <Card padding="md">
              <h3 className="font-medium text-brand-deep-green mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-coral" />
                Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-md border border-brand-soft-border bg-brand-offwhite">
                  <span className="text-brand-secondary text-sm">Time</span>
                  <span className="font-medium text-brand-deep-green text-sm">
                    {Math.floor((report.timeOnPlatform || 0) / 60)}m {(report.timeOnPlatform || 0) % 60}s
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-md border border-brand-soft-border bg-brand-offwhite">
                  <span className="text-brand-secondary text-sm">Integrity</span>
                  <span className={`font-medium text-sm ${
                    report.cheatingProbability < 30 ? 'text-brand-forest' :
                    report.cheatingProbability < 60 ? 'text-brand-muted' : 'text-[#C0504D]'
                  }`}>
                    {(100 - (report.cheatingProbability || 0))}%
                  </span>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Behavioral */}
          <motion.div variants={itemVariants}>
            <Card padding="md">
              <h3 className="font-medium text-brand-deep-green mb-4 flex items-center gap-2">
                <Eye className="w-4 h-4 text-brand-coral" />
                Analysis
              </h3>
              <div className="space-y-4">
                {[
                  { label: 'Eye Contact', value: report.behavioralInsights?.eyeContact || 0 },
                  { label: 'Confidence', value: report.behavioralInsights?.confidence || 0 },
                  { label: 'Clarity', value: report.behavioralInsights?.clarity || 0 }
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-brand-secondary">{item.label}</span>
                      <span className="text-sm font-medium text-brand-deep-green">{item.value}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-brand-light-green overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="h-full rounded-full bg-brand-forest"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Strengths & Weak Areas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div variants={itemVariants}>
          <Card className="h-full" padding="md">
            <h2 className="font-serif text-lg text-brand-deep-green mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-brand-forest" />
              Strengths
            </h2>
            <div className="space-y-3">
              {report.strengths?.length > 0 ? (
                report.strengths.map((strength, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-md border border-brand-forest/20 bg-brand-forest/5"
                  >
                    <div className="w-5 h-5 rounded-full bg-brand-forest/20 flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3 text-brand-forest" />
                    </div>
                    <span className="text-brand-secondary text-sm">{strength}</span>
                  </motion.div>
                ))
              ) : (
                <p className="text-brand-muted text-center py-4 text-sm">No strengths identified</p>
              )}
            </div>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="h-full" padding="md">
            <h2 className="font-serif text-lg text-brand-deep-green mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#C0504D]" />
              Areas to Improve
            </h2>
            <div className="space-y-3">
              {report.weakAreas?.length > 0 ? (
                report.weakAreas.map((area, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-md border border-[#E3CFC7] bg-[#F3E7E5]"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#C0504D]/20 flex items-center justify-center">
                      <AlertTriangle className="w-3 h-3 text-[#C0504D]" />
                    </div>
                    <span className="text-brand-secondary text-sm">{area}</span>
                  </motion.div>
                ))
              ) : (
                <p className="text-brand-muted text-center py-4 text-sm">No weak areas identified</p>
              )}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Suggestions */}
      <motion.div variants={itemVariants}>
        <Card padding="md">
          <h2 className="font-serif text-lg text-brand-deep-green mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-brand-coral" />
            Suggestions
          </h2>
          <div className="space-y-3">
            {report.suggestions?.length > 0 ? (
              report.suggestions.map((suggestion, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 p-4 rounded-md border border-brand-soft-border bg-brand-offwhite"
                >
                  <div className="w-5 h-5 rounded-full bg-brand-forest/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-[10px] font-bold">→</span>
                  </div>
                  <span className="text-brand-secondary text-sm">{suggestion}</span>
                </motion.div>
              ))
            ) : (
              <p className="text-brand-muted text-center py-4 text-sm">No suggestions available</p>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Learning Path */}
      {report.aiRecommendations?.learningPath?.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card className="border-brand-forest/20 bg-brand-white" padding="md">
            <h2 className="font-serif text-lg text-brand-deep-green mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-forest" />
              Learning Path
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {report.aiRecommendations.learningPath.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-brand-offwhite rounded-xl p-4 border border-brand-soft-border"
                >
                  <div className={`inline-block px-3 py-1 rounded-full text-[10px] font-semibold mb-3 ${
                    item.priority === 'high' ? 'border-[#E3CFC7] bg-[#F3E7E5] text-[#C0504D]' :
                    item.priority === 'medium' ? 'border-brand-soft-border bg-brand-offwhite text-brand-muted' : 'border-brand-forest/20 bg-brand-forest/5 text-brand-forest'
                  }`}>
                    {item.priority}
                  </div>
                  <h3 className="font-medium text-brand-deep-green mb-2">{item.topic}</h3>
                  <ul className="text-sm text-brand-secondary space-y-1">
                    {item.resources?.map((r, j) => (
                      <li key={j} className="flex items-center gap-1">
                        <span>•</span> {r}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Action Buttons */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3">
        <Button 
          onClick={() => navigate('/home')}
          variant="primary"
          size="sm"
          icon={PlayCircle}
          fullWidth
        >
          Start New Interview
        </Button>
        <Button 
          onClick={() => navigate('/ai-chat')}
          variant="outline"
          size="sm"
          icon={MessageCircle}
          fullWidth
        >
          Chat with AI Coach
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default ReportPage;
