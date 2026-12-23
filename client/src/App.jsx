import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Learning from './pages/Learning';
import AIChat from './pages/AIChat';
import MockTest from './pages/MockTest';
import Profile from './pages/Profile';
import Interview from './pages/Interview';
import ReportPage from './pages/ReportPage';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-cream">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-brand-forest border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }
  
  return user ? children : <Navigate to="/login" replace />;
};

const AuthRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-cream">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-brand-forest border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }
  
  return user ? <Navigate to="/home" replace /> : children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes - Landing page is default */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
      <Route path="/register" element={<AuthRoute><Register /></AuthRoute>} />
      
      {/* Protected Routes */}
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="home" element={<Home />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="learning" element={<Learning />} />
        <Route path="ai-chat" element={<AIChat />} />
        <Route path="mock-test" element={<MockTest />} />
        <Route path="profile" element={<Profile />} />
        <Route path="interview/:id" element={<Interview />} />
        <Route path="report/:id" element={<ReportPage />} />
      </Route>
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;