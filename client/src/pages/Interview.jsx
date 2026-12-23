import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, CameraOff, Code2, FileText, CheckCircle2, ArrowLeft, 
  ArrowRight, Send, Loader2, AlertCircle
} from 'lucide-react';
import { interviewAPI, reportAPI } from '../utils/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Interview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [subjectiveAnswer, setSubjectiveAnswer] = useState('');
  const videoRef = useRef(null);

  useEffect(() => {
    fetchInterview();
  }, [id]);

  useEffect(() => {
    if (showCamera && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
          videoRef.current.srcObject = stream;
          setCameraStream(stream);
        })
        .catch(err => console.error('Camera error:', err));
    }
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [showCamera]);

  const fetchInterview = async () => {
    try {
      const res = await interviewAPI.getInterview(id);
      if (res.data.success) {
        setInterview(res.data.interview);
        
        if (res.data.interview.status === 'completed') {
          try {
            const reportRes = await reportAPI.get(id);
            if (reportRes.data.success) {
              navigate(`/report/${id}`);
              return;
            }
          } catch (e) {
            navigate(`/report/${id}`);
            return;
          }
        }
        
        if (res.data.interview.currentRound !== 'completed' && res.data.interview.currentRound !== null) {
          fetchQuestions(res.data.interview.currentRound);
        }
      }
    } catch (error) {
      console.error('Error fetching interview:', error);
    }
    setLoading(false);
  };

  const fetchQuestions = async (round) => {
    try {
      const res = await interviewAPI.getQuestions(id);
      if (res.data.success) {
        setQuestions(res.data.questions);
      }
    } catch (error) {
      console.error('Error fetching questions:', error);
    }
    setLoading(false);
  };

  const handleAnswer = async (answer) => {
    setSubmitting(true);
    try {
      const question = questions[currentQuestion];
      
      if (interview.currentRound === 'assessment') {
        await interviewAPI.submitAnswer(id, {
          questionId: question._id,
          answer,
          timeSpent: 30
        });
      } else if (interview.currentRound === 'coding') {
        await interviewAPI.submitCode(id, {
          questionId: question._id,
          code: answer.code,
          language: answer.language,
          output: answer.output
        });
      } else {
        await interviewAPI.submitSubjective(id, {
          questionId: question._id,
          answer
        });
      }

      setAnswers({ ...answers, [currentQuestion]: answer });

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        await nextRound();
      }
    } catch (error) {
      console.error('Error submitting answer:', error);
    }
    setSubmitting(false);
  };

  const nextRound = async () => {
    try {
      const res = await interviewAPI.nextRound(id);
      if (res.data.success) {
        setInterview(res.data.interview);
        if (res.data.interview.currentRound === 'completed') {
          const reportRes = await reportAPI.generate(id);
          if (reportRes.data.success) {
            navigate(`/report/${reportRes.data.report._id}`);
          }
        } else {
          setCurrentQuestion(0);
          setAnswers({});
          fetchQuestions(res.data.interview.currentRound);
        }
      }
    } catch (error) {
      console.error('Error moving to next round:', error);
    }
  };

  const getRoundColor = (round) => {
    switch (round) {
      case 'assessment': return 'forest';
      case 'coding': return 'forest';
      case 'core': return 'coral';
      case 'hr': return 'coral';
      default: return 'muted';
    }
  };

  const roundLabels = {
    assessment: 'Assessment Round',
    coding: 'Coding Round',
    core: 'Core Round',
    hr: 'HR Round',
  };

  const renderAssessment = () => {
    const q = questions[currentQuestion];
    return (
      <motion.div
        key="assessment"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
      >
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <div className={`px-3 py-1.5 rounded-md text-xs font-semibold bg-brand-forest/10 text-brand-deep-green border border-brand-forest/20`}>
            Assessment Round
          </div>
        </div>

        <Card padding="lg">
          <h3 className="font-serif text-xl text-brand-deep-green mb-8">{q?.question}</h3>
          
          <div className="space-y-3">
            {q?.options?.map((opt, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleAnswer(opt)}
                disabled={submitting}
                className={`w-full p-4 text-left rounded-md border transition-base text-left ${
                  answers[currentQuestion] === opt
                    ? 'border-brand-forest bg-brand-forest/5 text-brand-deep-green'
                    : 'border-brand-soft-border text-brand-secondary hover:border-brand-muted hover:bg-brand-offwhite'
                }`}
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-soft-border text-xs font-bold text-brand-deep-green mr-3">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="text-brand-primary">{opt}</span>
              </motion.button>
            ))}
          </div>
        </Card>

        <div className="flex gap-3">
          {currentQuestion > 0 && (
            <Button
              onClick={() => setCurrentQuestion(currentQuestion - 1)}
              variant="outline"
              icon={ArrowLeft}
              size="sm"
            >
              Previous
            </Button>
          )}
          <Button
            onClick={() => handleAnswer(answers[currentQuestion] || q?.options?.[0])}
            disabled={submitting || !answers[currentQuestion]}
            variant="primary"
            size="sm"
            icon={Send}
          >
            {submitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <span>Submit Answer</span>
            )}
          </Button>
        </div>
      </motion.div>
    );
  };

  const renderCoding = () => {
    const q = questions[currentQuestion];

    return (
      <motion.div
        key="coding"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
      >
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
            Problem {currentQuestion + 1} of {questions.length}
          </span>
          <div className={`px-3 py-1.5 rounded-md text-xs font-semibold bg-brand-forest/10 text-brand-deep-green border border-brand-forest/20`}>
            Coding Round
          </div>
        </div>

        <Card padding="lg">
          <h3 className="font-serif text-xl text-brand-deep-green mb-6">{q?.question}</h3>
          
          <div className="mb-6">
            <label className="label">Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="input-field"
            >
              <option value="javascript" className="text-brand-primary">JavaScript</option>
              <option value="python" className="text-brand-primary">Python</option>
              <option value="java" className="text-brand-primary">Java</option>
              <option value="cpp" className="text-brand-primary">C++</option>
              <option value="c" className="text-brand-primary">C</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="label">Your Solution</label>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={15}
              className="w-full px-4 py-3 rounded-md border border-brand-soft-border bg-brand-white text-brand-primary font-mono text-sm placeholder-brand-muted focus:border-brand-forest focus:outline-none transition-base resize-none"
              placeholder="// Write your code here..."
            />
          </div>

          <Button
            onClick={() => { handleAnswer({ code, language, output: '' }); setCode(''); }}
            disabled={submitting || !code}
            variant="primary"
            size="sm"
            icon={Send}
          >
            {submitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <span>Submit Solution</span>
            )}
          </Button>
        </Card>
      </motion.div>
    );
  };

  const renderSubjective = (round) => {
    const q = questions[currentQuestion];
    const isHR = round === 'hr';

    return (
      <motion.div
        key={round}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
      >
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <div className={`px-3 py-1.5 rounded-md text-xs font-semibold ${getRoundColor(round) === 'forest' ? 'bg-brand-forest/10 text-brand-deep-green border border-brand-forest/20' : 'bg-brand-coral/10 text-[#C0504D] border border-[#C0504D]/20'}`}>
            {roundLabels[round]}
          </div>
        </div>

        <Card padding="lg">
          <h3 className="font-serif text-xl text-brand-deep-green mb-6">{q?.question}</h3>
          
          {isHR && (
            <div className="mb-6 p-4 rounded-md border border-[#E3CFC7] bg-[#F3E7E5] flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-[#C0504D]" />
              <p className="text-sm text-[#C0504D]">Tip: Start with your introduction and be confident!</p>
            </div>
          )}

          <div className="mb-6">
            <label className="label">Your Answer</label>
            <textarea
              value={subjectiveAnswer}
              onChange={(e) => setSubjectiveAnswer(e.target.value)}
              rows={8}
              className="input-field"
              placeholder="Type your answer here..."
            />
          </div>

          <Button
            onClick={() => { handleAnswer(subjectiveAnswer); setSubjectiveAnswer(''); }}
            disabled={submitting || !subjectiveAnswer}
            variant="primary"
            size="sm"
            icon={Send}
          >
            {submitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <span>Submit Answer</span>
            )}
          </Button>
        </Card>
      </motion.div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-cream">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-brand-forest border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-brand-secondary text-sm">Loading interview...</p>
        </div>
      </div>
    );
  }

  if (!interview) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-cream">
        <div className="text-center">
          <p className="text-brand-secondary text-sm">Interview not found</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-brand-cream p-4 md:p-8"
    >
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="font-serif text-2xl text-brand-deep-green">
              {interview.type === 'cse' ? 'CSE/IT' : `Non-CSE (${interview.stream})`} Interview
            </h1>
            <p className="text-brand-secondary text-sm capitalize">Difficulty: {interview.difficulty}</p>
          </div>
          <button
            onClick={() => setShowCamera(!showCamera)}
            className={`py-2 px-4 rounded-md border transition-base flex items-center gap-2 text-sm font-medium ${
              showCamera 
                ? 'border-[#E3CFC7] bg-[#F3E7E5] text-[#C0504D]' 
                : 'border-brand-soft-border text-brand-secondary hover:bg-brand-offwhite hover:text-brand-forest'
            }`}
          >
            {showCamera ? <CameraOff className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
            <span>{showCamera ? 'Stop Camera' : 'Enable Camera'}</span>
          </button>
        </div>

        {/* Camera Preview */}
        <AnimatePresence>
          {showCamera && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="rounded-xl overflow-hidden border border-brand-soft-border"
            >
              <video
                ref={videoRef}
                autoPlay
                muted
                className="w-full max-h-64 object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Question Content */}
        <AnimatePresence mode="wait">
          {questions.length > 0 && (
            <>
              {interview.currentRound === 'assessment' && renderAssessment()}
              {interview.currentRound === 'coding' && renderCoding()}
              {interview.currentRound === 'core' && renderSubjective('core')}
              {interview.currentRound === 'hr' && renderSubjective('hr')}
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Interview;
