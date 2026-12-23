import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'cse',
    stream: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const result = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        stream: formData.role === 'non-cse' ? formData.stream : null
      });

      if (result.success) {
        navigate('/home', { replace: true });
      } else {
        setError(result.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Register error:', err);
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

  return (
    <div className="min-h-screen bg-brand-cream flex items-center justify-center px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        {/* Brand */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-center mb-8"
        >
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-lg bg-brand-forest flex items-center justify-center text-white font-bold text-lg">
              S
            </div>
            <span className="font-semibold text-brand-deep-green tracking-tight">InterviewAI</span>
          </Link>
          <h1 className="font-serif text-3xl text-brand-deep-green mb-2">Create account</h1>
          <p className="text-brand-secondary text-sm">Start your interview preparation journey</p>
        </motion.div>

        {/* Register Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="rounded-xl border border-brand-soft-border bg-brand-white p-8 shadow-sm"
        >
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 px-4 py-3 rounded-md bg-[#F3E7E5] border border-[#E3CFC7] text-[#C0504D] text-sm mb-6"
            >
              <span className="w-5 h-5 rounded-full bg-[#C0504D]/10 flex items-center justify-center text-[10px]">!</span>
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Full Name</label>
              <Input
                type="text"
                name="name"
                icon={User}
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                autoComplete="name"
              />
            </div>

            <div>
              <label className="label">Email</label>
              <Input
                type="email"
                name="email"
                icon={Mail}
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </div>

            <div>
              <label className="label">Password</label>
              <Input
                type="password"
                name="password"
                icon={Lock}
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                autoComplete="new-password"
              />
            </div>

            <div>
              <label className="label">Confirm Password</label>
              <Input
                type="password"
                name="confirmPassword"
                icon={Lock}
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
                autoComplete="new-password"
              />
            </div>

            {/* Role Selection */}
            <div>
              <label className="label">I am a</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'cse' })}
                  className={`py-3 rounded-md border text-sm font-medium transition-base ${
                    formData.role === 'cse'
                      ? 'border-brand-forest bg-brand-forest text-white'
                      : 'border-brand-soft-border text-brand-secondary hover:bg-brand-offwhite'
                  }`}
                >
                  CSE/IT
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'non-cse' })}
                  className={`py-3 rounded-md border text-sm font-medium transition-base ${
                    formData.role === 'non-cse'
                      ? 'border-brand-forest bg-brand-forest text-white'
                      : 'border-brand-soft-border text-brand-secondary hover:bg-brand-offwhite'
                  }`}
                >
                  Non-CSE
                </button>
              </div>
            </div>

            {/* Stream Selection */}
            {formData.role === 'non-cse' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4"
              >
                <label className="label">Stream</label>
                <select
                  name="stream"
                  value={formData.stream}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="" className="text-brand-muted">Select your stream</option>
                  {streams.map((stream) => (
                    <option key={stream.value} value={stream.value} className="text-brand-primary">
                      {stream.label}
                    </option>
                  ))}
                </select>
              </motion.div>
            )}

            <Button
              type="submit"
              disabled={loading}
              variant="primary"
              size="lg"
              fullWidth
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-brand-secondary text-sm">
              Already have an account?{' '}
              <Link 
                to="/login" 
                className="text-brand-forest font-medium hover:text-brand-deep-green transition-colors"
              >
                Sign In
              </Link>
            </p>
          </div>
        </motion.div>

        <p className="text-center text-sm text-brand-muted mt-10">
          © 2025 InterviewAI. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
