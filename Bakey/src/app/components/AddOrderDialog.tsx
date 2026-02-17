// Add Order Dialog Component with multi-language support
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus, Mic, MicOff, AlertCircle } from 'lucide-react';
import { Order, PaymentType, DeliveryMode, Occasion, Language } from '../types/order';
import { t } from '../utils/translations';

interface AddOrderDialogProps {
  language: Language;
  onAddOrder: (order: Omit<Order, 'id' | 'createdAt' | 'priority'>) => void;
}

export function AddOrderDialog({ language, onAddOrder }: AddOrderDialogProps) {
  const [open, setOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const [micPermissionDenied, setMicPermissionDenied] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    cakeType: '',
    size: '',
    deadline: '',
    paymentType: 'postpaid' as PaymentType,
    transactionId: '',
    deliveryMode: 'pickup' as DeliveryMode,
    occasion: 'birthday' as Occasion,
    isRegularCustomer: false,
  });

  // Check for Web Speech API support
  const isSpeechSupported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;

  const parseVoiceCommand = (transcript: string) => {
    const lowerTranscript = transcript.toLowerCase();
    const extractedData: any = {
      customerName: '',
      cakeType: '',
      size: '',
      deadline: '',
      deliveryMode: '',
    };

    // Extract customer name - look for "for [name]" or "customer [name]"
    const namePatterns = [
      /(?:for|customer|name)\s+(?:is\s+)?([a-z]+(?:\s+[a-z]+)?)/i,
      /([a-z]+(?:\s+[a-z]+)?)\s+(?:wants|ordered)/i
    ];
    for (const pattern of namePatterns) {
      const match = lowerTranscript.match(pattern);
      if (match && match[1]) {
        extractedData.customerName = match[1].trim();
        break;
      }
    }

    // Extract cake type
    const cakeTypes = ['chocolate', 'vanilla', 'strawberry', 'red velvet', 'black forest', 'pineapple', 'butterscotch', 'truffle'];
    for (const type of cakeTypes) {
      if (lowerTranscript.includes(type)) {
        extractedData.cakeType = type.charAt(0).toUpperCase() + type.slice(1);
        break;
      }
    }

    // Extract size - look for weight patterns
    const sizeMatch = lowerTranscript.match(/(\d+(?:\.\d+)?)\s*(kg|kilo|kilogram|pound|lb)/i);
    if (sizeMatch) {
      extractedData.size = sizeMatch[1] + 'kg';
    }

    // Extract delivery mode
    if (lowerTranscript.includes('delivery') || lowerTranscript.includes('deliver')) {
      extractedData.deliveryMode = 'delivery';
    } else if (lowerTranscript.includes('pickup') || lowerTranscript.includes('pick up')) {
      extractedData.deliveryMode = 'pickup';
    }

    // Extract deadline/date - look for date/time patterns
    const today = new Date();
    if (lowerTranscript.includes('today')) {
      const deadline = new Date(today);
      deadline.setHours(18, 0, 0, 0);
      extractedData.deadline = deadline.toISOString().slice(0, 16);
    } else if (lowerTranscript.includes('tomorrow')) {
      const deadline = new Date(today);
      deadline.setDate(deadline.getDate() + 1);
      deadline.setHours(18, 0, 0, 0);
      extractedData.deadline = deadline.toISOString().slice(0, 16);
    } else {
      // Look for specific dates like "25th", "26th December", etc.
      const dateMatch = lowerTranscript.match(/(\d{1,2})(?:st|nd|rd|th)?(?:\s+(january|february|march|april|may|june|july|august|september|october|november|december))?/i);
      if (dateMatch) {
        const day = parseInt(dateMatch[1]);
        const month = dateMatch[2] ? new Date(Date.parse(dateMatch[2] + " 1, 2000")).getMonth() : today.getMonth();
        const deadline = new Date(today.getFullYear(), month, day, 18, 0, 0, 0);
        if (deadline < today) {
          deadline.setFullYear(deadline.getFullYear() + 1);
        }
        extractedData.deadline = deadline.toISOString().slice(0, 16);
      }
    }

    return extractedData;
  };

  const handleVoiceCommand = async () => {
    if (!isSpeechSupported) {
      alert(language === 'en' ? 'Voice recognition is not supported in your browser' 
        : language === 'hi' ? 'आपके ब्राउज़र में वॉइस पहचान समर्थित नहीं है'
        : language === 'kn' ? 'ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ'
        : 'మీ బ్రౌజర్‌లో వాయిస్ గుర్తింపు మద్దతు లేదు');
      return;
    }

    // Request microphone permission first
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error: any) {
      // Silently handle permission denial - user will see UI message
      setMicPermissionDenied(true);
      
      // Show user-friendly alert
      const errorMessage = language === 'en' 
        ? '🎤 Microphone Access Required\n\nPlease allow microphone access:\n1. Click the 🔒 or camera icon in your browser\'s address bar\n2. Change microphone permission to "Allow"\n3. Click the voice button again to record\n\nOr you can enter order details manually below.'
        : language === 'hi'
        ? '🎤 माइक्रोफ़ोन एक्सेस आवश्यक\n\nकृपया माइक्रोफ़ोन एक्सेस की अनुमति दें:\n1. अपने ब्राउज़र के एड्रेस बार में 🔒 या कैमरा आइकन पर क्लिक करें\n2. माइक्रोफ़ोन अनुमति को "अनुमति दें" में बदलें\n3. रिकॉर्ड करने के लिए वॉयस बटन पर फिर से क्लिक करें\n\nया आप नीचे मैन्युअल रूप से ऑर्डर विवरण दर्ज कर सकते हैं।'
        : language === 'kn'
        ? '🎤 ಮೈಕ್ರೊಫೋನ್ ಪ್ರವೇಶ ಅಗತ್ಯವಿದೆ\n\nದಯವಿಟ್ಟು ಮೈಕ್ರೊಫೋನ್ ಪ್ರವೇಶವನ್ನು ಅನುಮತಿಸಿ:\n1. ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ ವಿಳಾಸ ಪಟ್ಟಿಯಲ್ಲಿ 🔒 ಅಥವಾ ಕ್ಯಾಮೆರಾ ಐಕಾನ್ ಕ್ಲಿಕ್ ಮಾಡಿ\n2. ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿಯನ್ನು "ಅನುಮತಿಸು" ಗೆ ಬದಲಾಯಿಸಿ\n3. ರೆಕಾರ್ಡ್ ಮಾಡಲು ಧ್ವನಿ ಬಟನ್ ಮತ್ತೆ ಕ್ಲಿಕ್ ಮಾಡಿ\n\nಅಥವಾ ನೀವು ಕೆಳಗೆ ಆರ್ಡರ್ ವಿವರಗಳನ್ನು ಹಸ್ತಚಾಲಿತವಾಗಿ ನಮೂದಿಸಬಹುದು।'
        : '🎤 మైక్రోఫోన్ యాక్సెస్ అవసరం\n\nదయచేసి మైక్రోఫోన్ యాక్సెస్‌ను అనుమతించండి:\n1. మీ బ్రౌజర్ అడ్రస్ బార్‌లో 🔒 లేదా కెమెరా చిహ్నాన్ని క్లిక్ చేయండి\n2. మైక్రోఫోన్ అనుమతిని "అనుమతించు"కు మార్చండి\n3. రికార్డ్ చేయడానికి వాయిస్ బటన్‌ను మళ్లీ క్లిక్ చేయండి\n\nలేదా మీరు దిగువన ఆర్డర్ వివరాలను మాన్యువల్‌గా నమోదు చేయవచ్చు।';
      
      alert(errorMessage);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = language === 'hi' ? 'hi-IN' 
      : language === 'kn' ? 'kn-IN'
      : language === 'te' ? 'te-IN'
      : 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsRecording(true);
      setVoiceTranscript('');
      setMissingFields([]);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setVoiceTranscript(transcript);

      // Parse the voice command
      const extractedData = parseVoiceCommand(transcript);

      // Update form with extracted data
      setFormData(prev => ({
        ...prev,
        customerName: extractedData.customerName || prev.customerName,
        cakeType: extractedData.cakeType || prev.cakeType,
        size: extractedData.size || prev.size,
        deadline: extractedData.deadline || prev.deadline,
        deliveryMode: extractedData.deliveryMode || prev.deliveryMode,
      }));

      // Check for missing mandatory fields
      const missing = [];
      if (!extractedData.customerName && !formData.customerName) missing.push(t('customerName', language));
      if (!extractedData.cakeType && !formData.cakeType) missing.push(t('cakeType', language));
      if (!extractedData.size && !formData.size) missing.push(t('size', language));
      if (!extractedData.deadline && !formData.deadline) missing.push(t('deadline', language));
      if (!extractedData.deliveryMode && !formData.deliveryMode) missing.push(t('deliveryMode', language));

      setMissingFields(missing);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsRecording(false);
      
      // Handle specific error types
      let errorMessage = '';
      if (event.error === 'not-allowed' || event.error === 'permission-denied') {
        errorMessage = language === 'en' 
          ? '🎤 Microphone blocked!\n\nPlease:\n1. Click the 🔒 or camera icon in the address bar\n2. Change microphone to "Allow"\n3. Try recording again'
          : language === 'hi'
          ? '🎤 माइक्रोफ़ोन ब्लॉक!\n\nकृपया:\n1. एड्रेस बार में 🔒 या कैमरा आइकन पर क्लिक करें\n2. माइक्रोफ़ोन को "अनुमति दें" में बदलें\n3. फिर से रिकॉर्डिंग का प्रयास करें'
          : language === 'kn'
          ? '🎤 ಮೈಕ್ರೊಫೋನ್ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ!\n\nದಯವಿಟ್ಟು:\n1. ವಿಳಾಸ ಪಟ್ಟಿಯಲ್ಲಿ 🔒 ಅಥವಾ ಕ್ಯಾಮೆರಾ ಐಕಾನ್ ಕ್ಲಿಕ್ ಮಾಡಿ\n2. ಮೈಕ್ರೊಫೋನ್ ಅನ್ನು "ಅನುಮತಿಸಿ" ಗೆ ಬದಲಾಯಿಸಿ\n3. ಮತ್ತೆ ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಯತ್ನಿಸಿ'
          : '🎤 మైక్రోఫోన్ బ్లాక్ అయింది!\n\nదయచేసి:\n1. చిరునామా పట్టీలో 🔒 లేదా కెమెరా చిహ్నాన్ని క్లిక్ చేయండి\n2. మైక్రోఫోన్‌ను "అనుమతించు"కి మార్చండి\n3. మళ్లీ రికార్డింగ్ ప్రయత్నించండి';
      } else if (event.error === 'no-speech') {
        errorMessage = language === 'en'
          ? 'No speech detected. Please try again.'
          : language === 'hi'
          ? 'कोई भाषण नहीं मिला। कृपया पुनः प्रयास करें।'
          : language === 'kn'
          ? 'यಾವುದೇ ಭಾಷಣ ಪತ್ತೆಯಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
          : 'ప్రసంగం గుర్తించబడలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.';
      } else if (event.error === 'network') {
        errorMessage = language === 'en'
          ? 'Network error. Please check your internet connection.'
          : language === 'hi'
          ? 'नेटवर्क त्रुटि। कृपया अपना इंटरनेट कनेक्शन जांचें।'
          : language === 'kn'
          ? 'ನೆಟ್‌ವರ್ಕ್ ದೋಷ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀलಿಸಿ.'
          : 'నెట్‌వర్ಕ్ లోపం. దయచేసి మీ ఇంటర్ನెట్ కనెక్షన్‌ను తనిఖీ చేయండి.';
      } else {
        errorMessage = language === 'en'
          ? 'Voice recognition failed. Please try again or enter manually.'
          : language === 'hi'
          ? 'वॉइस पहचान विफल। कृपया पुनः प्रयास करें या मैन्युअल रूप से दर्ज करें।'
          : language === 'kn'
          ? 'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಹಸ್ತಚಾಲಿತವಾಗಿ ನಮೂದಿಸಿ.'
          : 'వాయిస్ గుర్తింపు విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి లేదా మాన్యువల్‌గా నమోదు చేయండి.';
      }
      
      alert(errorMessage);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    try {
      recognition.start();
    } catch (error) {
      console.error('Failed to start recognition:', error);
      setIsRecording(false);
      alert(language === 'en' 
        ? 'Failed to start voice recognition. Please try again.'
        : language === 'hi'
        ? 'वॉइस पहचान शुरू करने में विफल। कृपया पुनः प्रयास करें।'
        : language === 'kn'
        ? 'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಪ್ರಾರಂಭಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
        : 'వాయిస్ గుర్తింపు ప్రారంಭించడం విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newOrder: Omit<Order, 'id' | 'createdAt' | 'priority'> = {
      customerName: formData.customerName,
      cakeType: formData.cakeType,
      size: formData.size,
      deadline: new Date(formData.deadline),
      paymentType: formData.paymentType,
      transactionId: formData.transactionId || undefined,
      isPaid: !!formData.transactionId, // Auto-mark as paid if transaction ID is provided
      isRegularCustomer: formData.isRegularCustomer,
      deliveryMode: formData.deliveryMode,
      occasion: formData.occasion,
      status: 'pending',
      accepted: null,
    };

    onAddOrder(newOrder);
    
    // Reset form
    setFormData({
      customerName: '',
      cakeType: '',
      size: '',
      deadline: '',
      paymentType: 'postpaid',
      transactionId: '',
      deliveryMode: 'pickup',
      occasion: 'birthday',
      isRegularCustomer: false,
    });
    
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          size="lg" 
          className="h-14 font-semibold text-white hover:opacity-90 rounded-full px-12 font-[Allura] text-[36px]"
          style={{ backgroundColor: '#5D4037' }}
        >
          <Plus className="w-6 h-6 mr-2" />
          {t('addOrder', language)}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{t('addOrder', language)}</DialogTitle>
          <DialogDescription className="sr-only">
            {language === 'en' && 'Form to add a new cake order'}
            {language === 'hi' && 'नया केक ऑर्डर जोड़ने के लिए फॉर्म'}
            {language === 'kn' && 'ಹೊಸ ಕೇಕ್ ಆರ್ಡರ್ ಸೇರಿಸಲು ಫಾರ್ಮ್'}
            {language === 'te' && 'కొత్త కేక్ ఆర్డర్ జోడించడానికి ఫారమ్'}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Voice Command Section */}
          {isSpeechSupported && (
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-300 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-purple-700">
                  {language === 'en' && '🎤 Voice Command'}
                  {language === 'hi' && '🎤 वॉइस कमांड'}
                  {language === 'kn' && '🎤 ಧ್ವನಿ ಆಜ್ಞೆ'}
                  {language === 'te' && '🎤 వాయిస్ కమాండ్'}
                </h3>
                <Button
                  type="button"
                  onClick={handleVoiceCommand}
                  disabled={isRecording}
                  className={`h-12 px-6 font-semibold ${
                    isRecording 
                      ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                      : 'bg-purple-600 hover:bg-purple-700'
                  }`}
                >
                  {isRecording ? (
                    <><MicOff className="w-5 h-5 mr-2" />
                    {language === 'en' && 'Listening...'}
                    {language === 'hi' && 'सुन रहा है...'}
                    {language === 'kn' && 'ಕೇಳುತ್ತಿದೆ...'}
                    {language === 'te' && 'వింటోంది...'}</>
                  ) : (
                    <><Mic className="w-5 h-5 mr-2" />
                    {language === 'en' && 'Start Recording'}
                    {language === 'hi' && 'रिकॉर्डिंग शुरू करें'}
                    {language === 'kn' && 'ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ'}
                    {language === 'te' && 'రికార్డింగ్ ప్రారంಭించండి'}</>
                  )}
                </Button>
              </div>

              {/* Voice Command Instructions */}
              <div className="text-sm text-gray-700 mb-2">
                <p className="font-medium mb-1">
                  {language === 'en' && '📝 Example: "Chocolate cake for Priya, 2kg, pickup, tomorrow"'}
                  {language === 'hi' && '📝 उदाहरण: "प्रिया के लिए चॉकलेट केक, 2 किलो, पिकअप, कल"'}
                  {language === 'kn' && '📝 ಉದಾಹರಣೆ: "ಪ್ರಿಯಾಗೆ ಚಾಕೊಲೇಟ್ ಕೇಕ್, 2 ಕೆಜಿ, ಪಿಕಪ್, ನಾಳೆ"'}
                  {language === 'te' && '📝 ఉదాహరణ: "ప్రియా కోసం చాక్లెట్ కేక్, 2 కేజీ, పికప్, రేపు"'}
                </p>
              </div>

              {/* Voice Transcript Display */}
              {voiceTranscript && (
                <div className="mt-3 p-3 bg-white rounded border border-purple-200">
                  <p className="text-sm font-semibold text-gray-600 mb-1">
                    {language === 'en' && 'Transcript:'}
                    {language === 'hi' && 'प्रतिलेख:'}
                    {language === 'kn' && 'ಪ್ರತಿಲೇಖನ:'}
                    {language === 'te' && 'లిప్యంతరీకరణ:'}
                  </p>
                  <p className="text-sm text-gray-800">{voiceTranscript}</p>
                </div>
              )}

              {/* Missing Fields Warning */}
              {missingFields.length > 0 && (
                <div className="mt-3 p-3 bg-yellow-50 border border-yellow-300 rounded flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-yellow-800 mb-1">
                      {language === 'en' && 'Missing Information - Please fill:'}
                      {language === 'hi' && 'लापता जानकारी - कृपया भरें:'}
                      {language === 'kn' && 'ಮಾಹಿತಿ ಕಾಣೆಯಾಗಿದೆ - ದಯವಿಟ್ಟು ತುಂಬಿಸಿ:'}
                      {language === 'te' && 'సమాచారం లేదు - దయచేసి పూరించండి:'}
                    </p>
                    <ul className="text-sm text-yellow-700 list-disc list-inside">
                      {missingFields.map((field, index) => (
                        <li key={index}>{field}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Microphone Permission Denied Warning */}
              {micPermissionDenied && (
                <div className="mt-3 p-3 bg-red-50 border border-red-300 rounded flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-red-800 mb-1">
                      {language === 'en' && 'Microphone Access Denied'}
                      {language === 'hi' && 'माइक्रोफ़ोन एक्सस निषेध'}
                      {language === 'kn' && 'ಮೈಕ್ರೊಫೋನ್ ಪ್ರವೇಶ ನಿಷೇಧ'}
                      {language === 'te' && 'మైక్రోఫోన్ యాక్సెస్ నిషేధించబడింది'}
                    </p>
                    <p className="text-sm text-red-700">
                      {language === 'en' && 'Please allow microphone access in your browser settings.'}
                      {language === 'hi' && 'कृपया अपने ब्राउज़र सेटिंग्स में माइक्रोफ़ोन एक्सेस अनुमति दें।'}
                      {language === 'kn' && 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಮೈಕ್ರೊಫೋನ್ ಪ್ರವೇಶವನ್ನು ಅನುಮತಿಸಿ.'}
                      {language === 'te' && 'దయచేసి మీ బ్రౌజర్‌సెట్టింగ్‌లలో మైక్రోఫోన్ యాక్సెస్‌ను అనుమతించండి.'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Customer Name */}
          <div className="space-y-2">
            <Label htmlFor="customerName">{t('customerName', language)}</Label>
            <Input
              id="customerName"
              placeholder={t('enterCustomerName', language)}
              value={formData.customerName}
              onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
              className="h-12"
              required
            />
          </div>

          {/* Cake Type */}
          <div className="space-y-2">
            <Label htmlFor="cakeType">{t('cakeType', language)}</Label>
            <Input
              id="cakeType"
              placeholder={t('enterCakeType', language)}
              value={formData.cakeType}
              onChange={(e) => setFormData({ ...formData, cakeType: e.target.value })}
              className="h-12"
              required
            />
          </div>

          {/* Size */}
          <div className="space-y-2">
            <Label htmlFor="size">{t('size', language)}</Label>
            <Input
              id="size"
              placeholder={t('enterSize', language)}
              value={formData.size}
              onChange={(e) => setFormData({ ...formData, size: e.target.value })}
              className="h-12"
              required
            />
          </div>

          {/* Deadline */}
          <div className="space-y-2">
            <Label htmlFor="deadline">{t('deadline', language)}</Label>
            <Input
              id="deadline"
              type="datetime-local"
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              className="h-12"
              required
            />
          </div>

          {/* Occasion */}
          <div className="space-y-2">
            <Label htmlFor="occasion">{t('occasion', language)}</Label>
            <Select 
              value={formData.occasion} 
              onValueChange={(value) => setFormData({ ...formData, occasion: value as Occasion })}
            >
              <SelectTrigger id="occasion" className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="birthday">{t('birthday', language)}</SelectItem>
                <SelectItem value="wedding">{t('wedding', language)}</SelectItem>
                <SelectItem value="anniversary">{t('anniversary', language)}</SelectItem>
                <SelectItem value="party">{t('party', language)}</SelectItem>
                <SelectItem value="other">{t('other', language)}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Delivery Mode */}
          <div className="space-y-2">
            <Label htmlFor="deliveryMode">{t('deliveryMode', language)}</Label>
            <Select 
              value={formData.deliveryMode} 
              onValueChange={(value) => setFormData({ ...formData, deliveryMode: value as DeliveryMode })}
            >
              <SelectTrigger id="deliveryMode" className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pickup">{t('pickup', language)}</SelectItem>
                <SelectItem value="delivery">{t('delivery', language)}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Payment Type */}
          <div className="space-y-2">
            <Label htmlFor="paymentType">{t('paymentType', language)}</Label>
            <Select 
              value={formData.paymentType} 
              onValueChange={(value) => setFormData({ ...formData, paymentType: value as PaymentType })}
            >
              <SelectTrigger id="paymentType" className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="prepaid">{t('prepaid', language)}</SelectItem>
                <SelectItem value="postpaid">{t('postpaid', language)}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Transaction ID */}
          <div className="space-y-2">
            <Label htmlFor="transactionId">{t('transactionId', language)}</Label>
            <Input
              id="transactionId"
              placeholder={t('enterTransactionId', language)}
              value={formData.transactionId}
              onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
              className="h-12"
            />
            <p className="text-xs text-gray-500">
              {language === 'en' && 'If provided, order will be marked as PAID automatically'}
              {language === 'hi' && 'यदि प्रदान किया गया है, तो ऑर्डर स्वचालित रूप से भुगतान के रूप में चिह्नित हो जाएगा'}
              {language === 'kn' && 'ಒದಗಿಸಿದರೆ, ಆರ್ಡರ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪಾವತಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಲಾಗುತ್ತದೆ'}
              {language === 'te' && 'అందించినట్లయితే, ఆర్డర్ స్వయంచాలకంగా చెల్లించబడింది అని గుర్తించబడుతుంది'}
            </p>
          </div>

          {/* Regular Customer */}
          <div className="flex items-center space-x-2">
            <input
              id="regularCustomer"
              type="checkbox"
              checked={formData.isRegularCustomer}
              onChange={(e) => setFormData({ ...formData, isRegularCustomer: e.target.checked })}
              className="w-5 h-5 rounded border-gray-300"
            />
            <Label htmlFor="regularCustomer" className="cursor-pointer">
              {t('regularCustomer', language)}
            </Label>
          </div>

          {/* Submit Button */}
          <div className="flex gap-2 pt-4">
            <Button 
              type="submit" 
              className="flex-1 h-14 text-lg font-semibold bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600"
            >
              {t('save', language)}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setOpen(false)}
              className="flex-1 h-14 text-lg font-semibold"
            >
              {t('cancel', language)}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}