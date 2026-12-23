import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Zap, MessageSquare, FileText, Code, User, Send, Bot } from 'lucide-react';
import { aiAPI } from '../utils/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const AIChat = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! I'm your AI interview coach. Ask me anything about interviews, practice questions, or get tips to improve your skills!" }
  ]);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;
    
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    const userInput = input;
    setInput('');
    setLoading(true);

    try {
      const res = await aiAPI.chat({ messages, userMessage: userInput });
      if (res.data.success) {
        const responseText = typeof res.data.response === 'string' 
          ? res.data.response 
          : res.data.response?.response || 'No response received';
        setMessages(prev => [...prev, { role: 'assistant', content: responseText }]);
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }]);
    }
    setLoading(false);
  };

  const quickActions = [
    { label: 'Practice Questions', prompt: 'Give me 5 practice interview questions with sample answers', icon: MessageSquare },
    { label: 'HR Tips', prompt: 'What are the best tips for succeeding in an HR interview round?', icon: User },
    { label: 'Coding Tips', prompt: 'How can I improve my coding skills for technical interviews?', icon: Code },
    { label: 'Resume Help', prompt: 'Give me tips for creating a strong resume', icon: FileText }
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
      className="space-y-6 h-[calc(100vh-4rem)] flex flex-col"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="font-serif text-3xl text-brand-deep-green mb-1">AI Interview Coach</h1>
        <p className="text-brand-secondary">Get personalized guidance and tips</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        {/* Chat Area */}
        <motion.div variants={itemVariants} className="lg:col-span-9 flex flex-col">
          <Card className="flex-1 flex flex-col overflow-hidden border-brand-soft-border" padding="none">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-5 rounded-xl ${
                    msg.role === 'user' 
                      ? 'bg-brand-forest text-white' 
                      : 'bg-brand-white border border-brand-soft-border text-brand-primary'
                  }`}>
                    {msg.role === 'assistant' && (
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-7 h-7 rounded-full bg-brand-forest flex items-center justify-center text-white">
                          <Bot className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-semibold text-brand-deep-green uppercase tracking-wider">AI Coach</span>
                      </div>
                    )}
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                  </div>
                </motion.div>
              ))}
              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-brand-offwhite p-5 rounded-xl border border-brand-soft-border">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 rounded-full bg-brand-muted animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-brand-muted animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-brand-muted animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-6 border-t border-brand-soft-border bg-brand-white">
              <div className="flex gap-3 max-w-xl">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me anything about interviews..."
                  className="flex-1 input-field"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={loading || !input.trim()}
                  variant="primary"
                  icon={Send}
                  size="sm"
                />
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Sidebar */}
        <div className="space-y-4 lg:col-span-3">
          {/* Quick Actions */}
          <motion.div variants={itemVariants}>
            <Card padding="md">
              <h3 className="font-medium text-brand-deep-green mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-brand-coral" />
                Quick Actions
              </h3>
              <div className="space-y-2">
                {quickActions.map((action, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setInput(action.prompt);
                    }}
                    disabled={loading}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-md border border-brand-soft-border text-brand-secondary text-sm text-left transition-base hover:bg-brand-offwhite hover:text-brand-forest disabled:opacity-50"
                  >
                    <action.icon className="w-4 h-4 text-brand-muted" />
                    {action.label}
                  </button>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Tips */}
          <motion.div variants={itemVariants}>
            <Card className="border-brand-forest/20 bg-brand-white" padding="md">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-light-green flex items-center justify-center text-brand-deep-green flex-shrink-0">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-brand-deep-green mb-1">Pro Tip</h4>
                  <p className="text-sm text-brand-secondary">
                    Be specific with your questions for better answers. Ask about specific roles, companies, or scenarios!
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default AIChat;
