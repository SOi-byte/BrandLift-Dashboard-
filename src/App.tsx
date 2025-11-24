import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { LandingPage } from './components/LandingPage';
import { SignUpPage } from './components/SignUpPage';
import { SignInPage } from './components/SignInPage';

type Page = 'landing' | 'signin' | 'signup';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  const handleGetStarted = () => {
    setCurrentPage('signin');
  };

  const handleBackToLanding = () => {
    setCurrentPage('landing');
  };

  const handleSignUpSuccess = () => {
    setCurrentPage('signin');
  };

  const handleSignInSuccess = () => {
    setCurrentPage('landing');
  };

  const handleNavigateToSignUp = () => {
    setCurrentPage('signup');
  };

  return (
    <AuthProvider>
      {currentPage === 'landing' && <LandingPage onGetStarted={handleGetStarted} />}
      {currentPage === 'signin' && (
        <SignInPage
          onBack={handleBackToLanding}
          onSuccess={handleSignInSuccess}
          onSignUpClick={handleNavigateToSignUp}
        />
      )}
      {currentPage === 'signup' && (
        <SignUpPage
          onBack={() => setCurrentPage('signin')}
          onSuccess={handleSignUpSuccess}
        />
      )}
    </AuthProvider>
  );
}

export default App;
