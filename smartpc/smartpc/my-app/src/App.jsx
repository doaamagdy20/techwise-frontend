import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import NewPasswordPage from './pages/NewPasswordPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import FAQPage from './pages/FAQPage';
import ChatbotPage from './pages/ChatbotPage';
import DashboardPage from './pages/DashboardPage';
import CompareDevicesPage from './pages/CompareDevicesPage';
import NotificationsPage from './pages/NotificationsPage';
import ProfilePage from './pages/ProfilePage';
import RecommendationsPage from './pages/RecommendationsPage';
import UsedDevicesEvaluation from './pages/UsedDevicesEvaluation';
import UpgradeDevice from './pages/UpgradeDevice';
import PerformanceAnalysis from './pages/PerformanceAnalysis';
import LearnMore from './pages/LearnMore';
import SmartTips from './pages/SmartTips';
import MarketAlerts from './pages/MarketAlerts';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;

      case 'login':
        return (
          <LoginPage
            setCurrentPage={setCurrentPage}
            setIsLoggedIn={setIsLoggedIn}
          />
        );

      case 'signup':
        return (
          <SignUpPage
            setCurrentPage={setCurrentPage}
          />
        );

      case 'verify':
        return <VerifyEmailPage setCurrentPage={setCurrentPage} />;

      case 'newpassword':
        return <NewPasswordPage setCurrentPage={setCurrentPage} />;

      case 'reset':
        return <ResetPasswordPage setCurrentPage={setCurrentPage} />;

      case 'dashboard':
        return isLoggedIn
          ? <DashboardPage setCurrentPage={setCurrentPage} />
          : <LoginPage setCurrentPage={setCurrentPage} setIsLoggedIn={setIsLoggedIn} />;

      case 'about':
        return <AboutPage setCurrentPage={setCurrentPage} />;

      case 'contact':
        return <ContactPage setCurrentPage={setCurrentPage} />;

      case 'faq':
        return <FAQPage setCurrentPage={setCurrentPage} />;

      case 'smart tips':
        return <SmartTips setCurrentPage={setCurrentPage} />;

      case 'market alerts':
        return <MarketAlerts setCurrentPage={setCurrentPage} />;

      case 'chatbot':
        return <ChatbotPage setCurrentPage={setCurrentPage} />;

      case 'compare':
        return <CompareDevicesPage setCurrentPage={setCurrentPage} />;

      case 'new-device':
        return <RecommendationsPage setCurrentPage={setCurrentPage} />;

      case 'performance':
        return <PerformanceAnalysis setCurrentPage={setCurrentPage} />;

      case 'used-device':
        return <UsedDevicesEvaluation setCurrentPage={setCurrentPage} />;

      case 'upgrade':
        return <UpgradeDevice setCurrentPage={setCurrentPage} />;

      case 'notifications':
        return <NotificationsPage setCurrentPage={setCurrentPage} />;

      case 'profile':
        return <ProfilePage setCurrentPage={setCurrentPage} setIsLoggedIn={setIsLoggedIn} />;

      case 'learnmore':
        return <LearnMore setCurrentPage={setCurrentPage} />;

      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  const authPages = ['login', 'signup', 'verify', 'reset', 'newpassword'];
  const showNavAndFooter = !authPages.includes(currentPage);

  return (
    <div className="min-h-screen flex flex-col">

      {showNavAndFooter && (
        <Navbar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          isLoggedIn={isLoggedIn}
          setIsLoggedIn={setIsLoggedIn}
        />
      )}

      <main className="flex-1">{renderPage()}</main>

      {showNavAndFooter && <Footer setCurrentPage={setCurrentPage} />}
    </div>
  );
}

export default App;
