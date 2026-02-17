// Login Page Component with multi-language support
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ChefHat } from 'lucide-react';
import { Language } from '../types/order';
import { t } from '../utils/translations';
import bakeyLogo from 'figma:asset/e1658fc91cfa1e1b3a8d6aa88a9382eec82d36f6.png';
import floralBorder from 'figma:asset/b860e12f2273371bd2eaf1374244679103937ecf.png';
import floralEdge from 'figma:asset/68132a31089e1174cac7355b3148185f570c7271.png';
import bakeryTile from 'figma:asset/680a43fb8f27edbbf6517e6ffc961919fe5952e9.png';

interface LoginPageProps {
  onLogin: (email: string, password: string, language: Language) => boolean;
  onSignUpClick: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export function LoginPage({ onLogin, onSignUpClick, language, onLanguageChange }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (email && password) {
      const success = onLogin(email, password, language);
      if (!success) {
        setError(
          language === 'en' ? 'Invalid email or password' :
          language === 'hi' ? 'अमान्य ईमेल या पासवर्ड' :
          language === 'kn' ? 'ಅಮಾನ್ಯ ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್' :
          'చెల్లని ఇమెయిల్ లేదా పాస్‌వర్డ్'
        );
      }
    }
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
      
      <div className="relative w-full max-w-md floating-card"
        style={{
          filter: 'drop-shadow(0 20px 25px rgba(0, 0, 0, 0.15))'
        }}
      >
        {/* Floral border frame using the imported image */}
        
        
        <Card 
          className="w-full shadow-2xl border-2 rounded-[40px] relative overflow-hidden"
          style={{
            borderColor: '#C19A6B',
            backgroundColor: '#EAE7DC',
          }}
        >
          <CardHeader className="text-center space-y-4 relative z-20">
            <div className="flex justify-center">
              <img 
                src={bakeyLogo} 
                alt="Bakey Logo" 
                className="w-40 h-40 object-contain"
              />
            </div>
            
            <CardDescription className="text-[#4e4647] font-[Caramel] p-[0px] text-[48px]">
              {t('login', language)}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Language Selection */}
              <div className="space-y-2">
                <Label className="font-[Bad_Script] text-[15px] font-[Caramel] text-[24px]" htmlFor="language">{t('selectLanguage', language)}</Label>
                <Select value={language} onValueChange={(value) => onLanguageChange(value as Language)}>
                  <SelectTrigger id="language" className="h-14 text-base">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="hi">हिंदी (Hindi)</SelectItem>
                    <SelectItem value="kn">ಕನ್ನಡ (Kannada)</SelectItem>
                    <SelectItem value="te">తెలుగు (Telugu)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <Label className="font-[Caramel] text-[30px] text-[25px]" htmlFor="email">{t('email', language)}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={t('enterEmail', language)}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-14 text-base"
                  required
                />
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <Label className="font-[Caramel] text-[244px] text-[24px]" htmlFor="password">{t('password', language)}</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder={t('enterPassword', language)}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-14 text-base"
                  required
                />
                {/* Sign Up Link */}
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={onSignUpClick}
                    className="text-blue-600 hover:text-blue-800 hover:underline font-medium font-[Caramel] text-[24px]"
                  >
                    {language === 'en' && "Don't have an account? Sign Up"}
                    {language === 'hi' && 'खाता नहीं है? साइन अप करें'}
                    {language === 'kn' && 'ಖಾತೆ ಇಲ್ಲವೇ? ಸೈನ್ ಅಪ್ ಮಾಡಿ'}
                    {language === 'te' && 'ఖాతా లేదా? సైన్ అప్ చేయండి'}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 bg-red-100 border border-red-300 rounded-lg text-red-700 text-sm">
                  {error}
                </div>
              )}

              {/* Login Button */}
              <Button 
                type="submit" 
                className="w-full h-14 font-semibold text-white hover:opacity-90 font-[Caramel] text-[48px]"
                style={{ backgroundColor: '#5D4037' }}
              >
                {t('login', language)}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}