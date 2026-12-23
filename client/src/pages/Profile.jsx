import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Briefcase, GraduationCap, Target, FileText, CheckCircle2, AlertCircle, Save, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { userAPI, aiAPI } from '../utils/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Avatar from '../components/ui/Avatar';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    education: {
      degree: user?.education?.degree || '',
      year: user?.education?.year || '',
      institution: user?.education?.institution || ''
    },
    preferences: {
      desiredRole: user?.preferences?.desiredRole || '',
      targetCompanies: user?.preferences?.targetCompanies?.join(', ') || ''
    },
    resumeText: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('education.') || name.startsWith('preferences.')) {
      const [section, field] = name.split('.');
      setFormData({
        ...formData,
        [section]: {
          ...formData[section],
          [field]: value
        }
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const updateData = {
        name: formData.name,
        education: formData.education,
        preferences: {
          ...formData.preferences,
          targetCompanies: formData.preferences.targetCompanies.split(',').map(c => c.trim()).filter(Boolean)
        }
      };

      const res = await userAPI.updateProfile(updateData);
      if (res.data.success) {
        updateUser(res.data.user);
        setMessage('Profile updated successfully!');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage('Error updating profile');
    }
    setLoading(false);
  };

  const handleResumeUpload = async () => {
    if (!formData.resumeText.trim()) {
      setMessage('Please paste your resume text first');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      const res = await aiAPI.parseResume({ resumeText: formData.resumeText });
      if (res.data.success) {
        updateUser(res.data.user);
        setMessage('Resume parsed successfully!');
      } else {
        setMessage(res.data.message || 'Error parsing resume');
      }
    } catch (error) {
      console.error('Error parsing resume:', error);
      setMessage(error.response?.data?.message || 'Error parsing resume');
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

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="font-serif text-3xl text-brand-deep-green mb-1">Profile</h1>
        <p className="text-brand-secondary">Manage your information</p>
      </motion.div>

      {/* Message */}
      {message && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-md ${
            message.includes('Error') 
              ? 'border border-[#E3CFC7] bg-[#F3E7E5] text-[#C0504D]'
              : 'border border-brand-forest/20 bg-brand-forest/10 text-brand-deep-green'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full ${message.includes('Error') ? 'bg-[#C0504D]/20' : 'bg-brand-forest/20'} flex items-center justify-center text-[10px] font-bold`}>
              {message.includes('Error') ? '!' : '✓'}
            </div>
            <span className="text-sm">{message}</span>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="h-full" padding="md">
            <div className="flex items-center gap-3 mb-6">
              <Avatar src={user?.avatar} name={user?.name} size="lg" />
              <h2 className="font-serif text-xl text-brand-deep-green">Personal Info</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="label">Full Name</label>
                <Input
                  type="text"
                  name="name"
                  icon={User}
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                />
              </div>

              <div>
                <label className="label">Email</label>
                <Input
                  type="email"
                  value={user?.email || ''}
                  disabled
                  className="input-field bg-brand-offwhite text-brand-secondary cursor-not-allowed"
                />
              </div>

              <div>
                <label className="label">Role</label>
                <Input
                  value={user?.role === 'cse' ? 'CSE/IT' : 'Non-CSE'} 
                  disabled
                  className="input-field bg-brand-offwhite text-brand-secondary cursor-not-allowed"
                />
              </div>

              {user?.stream && (
                <div>
                  <label className="label">Stream</label>
                  <Input
                    value={user.stream}
                    disabled
                    className="input-field bg-brand-offwhite text-brand-secondary cursor-not-allowed"
                  />
                </div>
              )}

              <div className="pt-6 border-t border-brand-soft-border">
                <h3 className="font-medium text-brand-deep-green mb-4">Education</h3>
                <div className="space-y-4">
                  <Input
                    type="text"
                    name="education.degree"
                    icon={GraduationCap}
                    value={formData.education.degree}
                    onChange={handleChange}
                    placeholder="Degree (e.g., B.Tech in Computer Science)"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      type="text"
                      name="education.year"
                      value={formData.education.year}
                      onChange={handleChange}
                      placeholder="Year (e.g., 2025)"
                    />
                    <Input
                      type="text"
                      name="education.institution"
                      icon={Briefcase}
                      value={formData.education.institution}
                      onChange={handleChange}
                      placeholder="Institution"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-brand-soft-border">
                <h3 className="font-medium text-brand-deep-green mb-4">Preferences</h3>
                <div className="space-y-4">
                  <Input
                    type="text"
                    name="preferences.desiredRole"
                    icon={Target}
                    value={formData.preferences.desiredRole}
                    onChange={handleChange}
                    placeholder="Desired Role (e.g., Software Engineer)"
                  />
                  <Input
                    type="text"
                    name="preferences.targetCompanies"
                    value={formData.preferences.targetCompanies}
                    onChange={handleChange}
                    placeholder="Target Companies (comma separated)"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                variant="primary"
                size="lg"
                fullWidth
                icon={Save}
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </Button>
            </form>
          </Card>
        </motion.div>

        {/* Resume & Account */}
        <div className="space-y-4 lg:col-span-1">
          {/* Resume Section */}
          <motion.div variants={itemVariants}>
            <Card padding="md">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-brand-light-green flex items-center justify-center text-brand-deep-green">
                  <FileText className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-xl text-brand-deep-green">Resume</h2>
              </div>
              
              {user?.resume?.uploaded ? (
                <div className="mb-6">
                  <div className="flex items-center gap-3 p-4 rounded-md border border-brand-forest/20 bg-brand-forest/5 mb-4">
                    <div className="w-10 h-10 rounded-full bg-brand-forest/10 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-brand-forest" />
                    </div>
                    <div>
                      <p className="font-medium text-brand-deep-green">Resume Uploaded</p>
                      <p className="text-sm text-brand-muted">Ready for AI interviews</p>
                    </div>
                  </div>
                  
                  {user?.resume?.parsed?.skills && (
                    <div>
                      <h4 className="font-medium text-brand-deep-green mb-3">Detected Skills:</h4>
                      <div className="flex flex-wrap gap-2">
                        {user.resume.parsed.skills.map((skill, i) => (
                          <motion.span
                            key={i}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className="px-3 py-1.5 rounded-full border border-brand-soft-border text-brand-secondary text-xs font-medium"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mb-6">
                  <div className="flex items-center gap-3 p-4 rounded-md border border-[#E3CFC7] bg-[#F3E7E5]">
                    <div className="w-10 h-10 rounded-full bg-[#C0504D]/10 flex items-center justify-center">
                      <AlertCircle className="w-5 h-5 text-[#C0504D]" />
                    </div>
                    <div>
                      <p className="font-medium text-[#C0504D]">No Resume</p>
                      <p className="text-sm text-brand-secondary">Upload to get personalized interviews</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mb-4">
                <label className="label">Paste Resume Text</label>
                <textarea
                  name="resumeText"
                  value={formData.resumeText}
                  onChange={handleChange}
                  rows={8}
                  placeholder="Paste your resume content here..."
                  className="input-field"
                />
              </div>

              <Button
                onClick={handleResumeUpload}
                disabled={loading}
                variant="outline"
                size="sm"
                fullWidth
                icon={FileText}
              >
                {loading ? 'Parsing...' : 'Parse Resume with AI'}
              </Button>
            </Card>
          </motion.div>

          {/* Account Section */}
          <motion.div variants={itemVariants}>
            <Card padding="md">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#F3E7E5] flex items-center justify-center text-[#C0504D]">
                  <Shield className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-xl text-brand-deep-green">Account</h2>
              </div>
              
              <div className="space-y-3">
                <button className="w-full py-3 rounded-md border border-brand-soft-border text-brand-secondary text-left flex items-center gap-3 hover:bg-brand-offwhite hover:text-brand-forest transition-base">
                  <Shield className="w-5 h-5" />
                  <span>Change Password</span>
                </button>
                <button className="w-full py-3 rounded-md border border-brand-soft-border text-[#C0504D]/60 text-left flex items-center gap-3 hover:bg-[#F3E7E5] hover:text-[#C0504D] transition-base">
                  <Shield className="w-5 h-5" />
                  <span>Delete Account</span>
                </button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;
