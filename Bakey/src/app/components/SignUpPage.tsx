// Sign Up Page Component with multi-language support
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ChefHat, ArrowLeft } from 'lucide-react';
import { Language, User } from '../types/order';
import { t } from '../utils/translations';
import bakeyLogo from 'figma:asset/e1658fc91cfa1e1b3a8d6aa88a9382eec82d36f6.png';
import bakeryTile from 'figma:asset/680a43fb8f27edbbf6517e6ffc961919fe5952e9.png';

interface SignUpPageProps {
  onSignUp: (user: User, language: Language) => void;
  onBackToLogin: () => void;
  language: Language;
}

export function SignUpPage({ onSignUp, onBackToLogin, language }: SignUpPageProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!firstName.trim()) {
      setError(
        language === 'en' ? 'First name is required' :
        language === 'hi' ? 'पहला नाम आवश्यक है' :
        language === 'kn' ? 'ಮೊದಲ ಹೆಸರು ಅಗತ್ಯವಿದೆ' :
        'మొదటి పేరు అవసరం'
      );
      return;
    }

    if (!lastName.trim()) {
      setError(
        language === 'en' ? 'Last name is required' :
        language === 'hi' ? 'अंतिम नाम आवश्यक है' :
        language === 'kn' ? 'ಕೊನೆಯ ಹೆಸರು ಅಗತ್ವಿದೆ' :
        'చివరి పేరు అవసరం'
      );
      return;
    }

    if (!email.trim() || !email.includes('@')) {
      setError(
        language === 'en' ? 'Valid email is required' :
        language === 'hi' ? 'वैध ईमेल आवश्यक है' :
        language === 'kn' ? 'ಮಾನ್ಯ ಇಮೇಲ್ ಅಗತ್ಯವಿದೆ' :
        'చెల్లుబాటు అయ్యే ఇమెయిల్ అవసరం'
      );
      return;
    }

    if (password.length < 6) {
      setError(
        language === 'en' ? 'Password must be at least 6 characters' :
        language === 'hi' ? 'पासवर्ड कम से कम 6 अक्षर का होना चाहिए' :
        language === 'kn' ? 'ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಾಗಿರಬೇಕು' :
        'పాస్‌వర్డ్ కనీసం 6 అక్షరాలు ఉండాలి'
      );
      return;
    }

    if (password !== confirmPassword) {
      setError(
        language === 'en' ? 'Passwords do not match' :
        language === 'hi' ? 'पासवर्ड मेल नहीं खाते' :
        language === 'kn' ? 'ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ' :
        'పాస్‌వర్డ్‌లు సరిపోలడం లేదు'
      );
      return;
    }

    // Check if email already exists
    const existingUsers = JSON.parse(localStorage.getItem('kcc_users') || '[]');
    if (existingUsers.some((u: User) => u.email.toLowerCase() === email.toLowerCase())) {
      setError(
        language === 'en' ? 'Email already registered. Please login.' :
        language === 'hi' ? 'ईमेल पहल से पंजीकृत है। कृपया लॉगिन करें।' :
        language === 'kn' ? 'ಇಮೇಲ್ ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ.' :
        'ఇమెయిల్ ఇప్పటికే నమోదు చేయబడింది. దయచేసి లాగిన్ చేయండి.'
      );
      return;
    }

    // Create new user
    const newUser: User = {
      email: email.trim().toLowerCase(),
      name: `${firstName.trim()} ${lastName.trim()}`,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      password: password, // In production, this should be hashed
    };

    onSignUp(newUser, language);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" style={{ backgroundColor: '#F5F5DC' }}>
      {/* Tiled cake background - covering whole screen */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url('${bakeryTile}')`,
          backgroundSize: '200px 200px',
          backgroundRepeat: 'repeat',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Light beige overlay */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundColor: '#F5F5DC',
          opacity: 0.7,
        }}
      />
      
      <style>{`
        @keyframes floatCard {
          0% {
            transform: translateY(0px);
          }
          25% {
            transform: translateY(-15px);
          }
          50% {
            transform: translateY(0px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        
        .floating-card {
          animation: floatCard 8s ease-in-out infinite;
        }
      `}</style>
      
      <Card className="w-full max-w-md shadow-2xl floating-card border-2 rounded-[40px]"
        style={{
          borderColor: '#C19A6B',
          backgroundColor: '#EAE7DC',
          filter: 'drop-shadow(0 20px 25px rgba(0, 0, 0, 0.15))'
        }}
      >
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <img 
              src={bakeyLogo} 
              alt="Bakey Logo" 
              className="w-24 h-24 object-contain"
            />
          </div>
          <CardTitle className="font-bold font-[Caramel] text-[36px] text-center" style={{ color: '#5D4037' }}>
            {language === 'en' && 'Create Account'}
            {language === 'hi' && 'खाता बनाएं'}
            {language === 'kn' && 'ಖಾತೆ ರಚಿಸಿ'}
            {language === 'te' && 'ఖాతా సృష్టించండి'}
          </CardTitle>
          <CardDescription className="font-[Caramel] text-[32px]">
            {language === 'en' && 'Join Bakey'}
            {language === 'hi' && 'बेकी में शामिल हों'}
            {language === 'kn' && 'ಬೇಕಿಗೆ ಸೇರಿ'}
            {language === 'te' && 'బేకీలో చేరండి'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-100 border border-red-300 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            {/* First Name */}
            <div className="space-y-2">
              <Label className="font-[Caramel] text-[15px] text-[16px] text-[20px] text-[24px] text-[32px] text-[24px]" htmlFor="firstName">
                {language === 'en' && 'First Name'}
                {language === 'hi' && 'पहला नाम'}
                {language === 'kn' && 'ಮೊದಲ ಹೆಸರು'}
                {language === 'te' && 'మొదటి పేరు'}
              </Label>
              <Input
                id="firstName"
                type="text"
                placeholder={
                  language === 'en' ? 'Enter first name' :
                  language === 'hi' ? 'पहला नाम दर्ज करें' :
                  language === 'kn' ? 'ಮೊದಲ ಹೆಸರು ನಮೂದಿಸಿ' :
                  'మొదటి పేరు నమోదు చేయండి'
                }
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="h-12 text-base"
                required
              />
            </div>

            {/* Last Name */}
            <div className="space-y-2">
              <Label className="font-[Caramel] text-[15px] text-[16px] text-[20px] text-[24px]" htmlFor="lastName">
                {language === 'en' && 'Last Name'}
                {language === 'hi' && 'अंतिम नाम'}
                {language === 'kn' && 'ಕೊನೆಯ ಹೆಸರು'}
                {language === 'te' && 'చివరి పేరు'}
              </Label>
              <Input
                id="lastName"
                type="text"
                placeholder={
                  language === 'en' ? 'Enter last name' :
                  language === 'hi' ? 'अंतिम नाम दर्ज करें' :
                  language === 'kn' ? 'ಕೊನೆಯ ಹೆಸರು ನಮೂದಿಸಿ' :
                  'చివరి పేరు నమోదు చేయండి'
                }
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="h-12 text-base"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label className="font-[Caramel] text-[15px] text-[16px] text-[20px] text-[24px]" htmlFor="email">{t('email', language)}</Label>
              <Input
                id="email"
                type="email"
                placeholder={t('enterEmail', language)}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 text-base"
                required
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label className="font-[Caramel] text-[15px] text-[16px] text-[20px] text-[24px]" htmlFor="password">
                {language === 'en' && 'Create Password'}
                {language === 'hi' && 'पासवर्ड बनाएं'}
                {language === 'kn' && 'ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಿ'}
                {language === 'te' && 'పాస్‌వర్డ్ సృష్టిచండి'}
              </Label>
              <Input
                id="password"
                type="password"
                placeholder={
                  language === 'en' ? 'At least 6 characters' :
                  language === 'hi' ? 'कम से कम 6 अक्षर' :
                  language === 'kn' ? 'ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು' :
                  'కనీసం 6 అక్షరాలు'
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 text-base"
                required
              />
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label className="font-[Caramel] text-[15px] text-[16px] text-[20px] text-[24px]" htmlFor="confirmPassword">
                {language === 'en' && 'Confirm Password'}
                {language === 'hi' && 'पासवर्ड की पुष्टि करें'}
                {language === 'kn' && 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ'}
                {language === 'te' && 'పాస్‌వర్డ్ నిర్ధారించండి'}
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder={
                  language === 'en' ? 'Re-enter password' :
                  language === 'hi' ? 'पासवर्ड पुनः दर्ज करें' :
                  language === 'kn' ? 'ಪಾಸ್‌ವರ್ಡ್ ಮರುನಮೂದಿಸಿ' :
                  'పాస్‌వర్డ్ మళ్లీ నమోదు చేయండి'
                }
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-12 text-base"
                required
              />
            </div>

            {/* Sign Up Button */}
            <Button 
              type="submit" 
              className="w-full h-12 font-semibold text-white hover:opacity-90 font-[Caramel] text-[32px]"
              style={{ backgroundColor: '#5D4037' }}
            >
              {language === 'en' && 'Sign Up'}
              {language === 'hi' && 'साइन अप करें'}
              {language === 'kn' && 'ಸೈನ್ ಅಪ್ ಮಾಡಿ'}
              {language === 'te' && 'సైన్ అప్ చేయండి'}
            </Button>

            {/* Back to Login */}
            <Button
              type="button"
              variant="ghost"
              onClick={onBackToLogin}
              className="w-full h-12 font-[Caramel] text-[32px]"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {language === 'en' && 'Back to Login'}
              {language === 'hi' && 'लॉगिन पर वापस जाएं'}
              {language === 'kn' && 'ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗಿ'}
              {language === 'te' && 'లాగిన్‌కు తిరిగి వెళ్ళండి'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}