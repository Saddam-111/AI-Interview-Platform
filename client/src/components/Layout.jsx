import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { 
  Home, 
  LayoutDashboard, 
  BookOpen, 
  MessageSquare, 
  User, 
  Menu, 
  X,
  Bot,
  GraduationCap,
  LogOut,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { path: '/home', label: 'Home', icon: Home },
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/learning', label: 'Learning', icon: BookOpen },
    { path: '/ai-chat', label: 'AI Chat Coach', icon: Bot },
    { path: '/mock-test', label: 'Mock Tests', icon: GraduationCap },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) setIsCollapsed(false);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    if (isMobile) setSidebarOpen(false);
  }, [location.pathname, isMobile]);

  const toggleSidebar = () => {
    if (isMobile) {
      setSidebarOpen(!sidebarOpen);
    } else {
      setIsCollapsed(!isCollapsed);
    }
  };

  const sidebarWidth = isCollapsed ? '16rem' : '18rem';
  const collapsedWidth = '6rem';

  return (
    <div className="min-h-screen bg-brand-cream relative">
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-brand-white border-b border-brand-soft-border">
        <div className="flex items-center justify-between px-4 h-16">
          <div className="flex items-center gap-3">
            <button
              onClick={toggleSidebar}
              className="p-2.5 rounded-md text-brand-deep-green hover:bg-brand-light-green transition-colors"
              aria-label={isMobile ? (sidebarOpen ? 'Close menu' : 'Open menu') : (isCollapsed ? 'Expand sidebar' : 'Collapse sidebar')}
            >
              {isMobile
                ? sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />
                : isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <Link to="/home" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-brand-forest flex items-center justify-center text-white font-bold text-lg">
                S
              </div>
              {!isCollapsed && (
                <span className="font-semibold text-brand-deep-green tracking-tight">InterviewAI</span>
              )}
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <div className="flex items-center gap-1">
              {navItems.slice(0, 3).map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'bg-brand-forest text-white'
                      : 'text-brand-secondary hover:bg-brand-offwhite hover:text-brand-forest'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link 
              to="/profile"
              className="p-2.5 rounded-md text-brand-deep-green hover:bg-brand-light-green transition-colors"
              title="Settings"
            >
              <Settings className="w-5 h-5" />
            </Link>
            <button
              onClick={logout}
              className="p-2.5 rounded-md text-brand-deep-green hover:bg-brand-light-green transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main wrapper with sidebar for desktop */}
      <div className="flex relative pt-16 min-h-screen">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <motion.aside
            initial={{ width: 0 }}
            animate={{ width: isCollapsed ? collapsedWidth : sidebarWidth }}
            transition={{ type:"spring", damping: 25, stiffness: 300 }}
            className={`fixed left-0 top-16 bottom-0 z-30 bg-brand-forest text-white border-r border-brand-deep-green flex flex-col overflow-hidden transition-all duration-30 ${isCollapsed ? collapsedWidth : sidebarWidth}`}
          >
            <div className="flex items-center gap-2 px-4 py-6 flex-shrink-0">
              <div className="w-8 h-8 rounded-md bg-brand-coral flex items-center justify-center text-white font-bold text-lg">
                S
              </div>
              {!isCollapsed && (
                <span className="font-semibold text-brand-cream tracking-tight min-w-0 truncate">InterviewAI</span>
              )}
            </div>
            <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'bg-brand-coral text-white shadow-md'
                      : 'text-brand-light-green hover:bg-brand-deep-green hover:text-white'
                  }`}
                >
                  <div className={`w-8 flex-shrink-0 ${!isCollapsed ? 'text-center' : ''}`}>
                    <item.icon className={`w-5 h-5 ${!isCollapsed ? 'ml-0.5' : 'mx-auto'}`} />
                  </div>
                  {!isCollapsed && item.label}
                </Link>
              ))}
            </nav>
            <div className="px-4 py-4 border-t border-brand-deep-green flex-shrink-0">
              <button
                onClick={logout}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-brand-light-green hover:text-white hover:bg-brand-deep-green ${!isCollapsed ? 'justify-start' : 'justify-center'}`}
              >
                <LogOut className={`w-5 h-5 ${!isCollapsed ? 'ml-0.5' : 'mx-auto'}`} />
                {!isCollapsed && <span>Logout</span>}
              </button>
            </div>
          </motion.aside>
        )}

        {/* Main Content */}
        <main className={`flex-1 pt-0 relative min-h-screen transition-all duration-300 ${!isMobile ? (isCollapsed ? 'pl-[6rem]' : 'pl-[18rem]') : ''}`}>
          <div className={`px-4 lg:px-6 pb-10 transition-all duration-300 ${isCollapsed ? 'lg:px-6' : ''}`}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            >
              <Outlet />
            </motion.div>
          </div>
        </main>
      </div>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && isMobile && (
          <motion.aside
            initial={{ translateX: '-100%' }}
            animate={{ translateX: 0 }}
            exit={{ translateX: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed left-0 top-16 bottom-0 z-50 w-[280px] bg-brand-forest text-white shadow-xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-6 flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-md bg-brand-coral flex items-center justify-center text-white font-bold text-lg">
                  S
                </div>
                <span className="font-semibold text-brand-cream tracking-tight">InterviewAI</span>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-md text-brand-cream hover:bg-brand-deep-green transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-4 py-3 space-y-1 overflow-y-auto">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'bg-brand-coral text-white shadow-md'
                      : 'text-brand-light-green hover:bg-brand-deep-green hover:text-white'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="px-4 py-4 border-t border-brand-deep-green flex-shrink-0">
              <button
                onClick={() => { logout(); setSidebarOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-brand-light-green hover:text-white hover:bg-brand-deep-green transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Layout;
