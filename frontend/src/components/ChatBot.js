import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAccessibility } from '../contexts/AccessibilityContext';
import '../styles/chatbot.css';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Namaste! I am Sahayak. How can I help you find a job or scheme today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false);
  const messagesEndRef = useRef(null);
  const chatbotRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const hasAutoOpened = useRef(false);
  const { language } = useAccessibility();

  // Speech Recognition Setup
  const recognition = useMemo(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    return SpeechRecognition ? new SpeechRecognition() : null;
  }, []);

  useEffect(() => {
    if (recognition) {
      recognition.lang = language === 'hi' ? 'hi-IN' : 'en-US';
    }
  }, [language, recognition]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (location.pathname === '/home' && !hasAutoOpened.current) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        hasAutoOpened.current = true;
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  const speak = useCallback((text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  }, [language]);

  useEffect(() => {
    if (isOpen) {
      const greeting = language === 'hi' ? "नमस्ते! मैं सहायक हूँ। आज मैं आपकी नौकरी या योजना खोजने में कैसे मदद कर सकता हूँ?" : "Namaste! I am Sahayak. How can I help you find a job or scheme today?";
      speak(greeting);
    }
  }, [isOpen, speak, language]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (chatbotRef.current && !chatbotRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSend = async (textOverride) => {
    const textToSend = typeof textOverride === 'string' ? textOverride : input;
    if (!textToSend.trim()) return;

    const userMessage = { text: textToSend, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Process message
    processMessage(textToSend);
  };

  const processMessage = (text) => {
    const lowerText = text.toLowerCase();
    let response = language === 'hi' ? "क्षमा करें, मुझे समझ नहीं आया। मैं आपको नौकरी, योजनाएँ खोजने या साइट नेविगेट करने में मदद कर सकता हूँ।" : "I'm sorry, I didn't understand that. I can help you find jobs, schemes, or navigate the site.";

    // Sahayak Logic
    if (lowerText.includes('hello') || lowerText.includes('hi') || lowerText.includes('namaste') || lowerText.includes('नमस्ते')) {
      response = language === 'hi' ? "नमस्ते! मैं सहायक हूँ। मुझसे दृष्टिबाधित या कम सुनने वालों के लिए नौकरियों के बारे में पूछें।" : "Hello! I am Sahayak. Ask me about jobs for the visually impaired or hard of hearing.";
    } else if ((lowerText.includes('post') && (lowerText.includes('job') || lowerText.includes('vacancy'))) || lowerText.includes('नौकरी पोस्ट')) {
      response = language === 'hi' ? "आपको नौकरी पोस्टिंग पेज पर ले जा रहा हूँ।" : "Taking you to the job posting page.";
      navigate('/job-open');
    } else if (lowerText.includes('job') || lowerText.includes('work') || lowerText.includes('vacancy') || lowerText.includes('नौकरी') || lowerText.includes('काम')) {
      response = language === 'hi' ? "आप हमारे जॉब्स पेज पर विभिन्न नौकरी के अवसर देख सकते हैं। मैं आपको वहां ले जा रहा हूँ।" : "You can explore various job openings on our Jobs page. I am taking you there now.";
      navigate('/job');
    } else if (lowerText.includes('scheme') || lowerText.includes('government') || lowerText.includes('योजना') || lowerText.includes('सरकार')) {
      response = language === 'hi' ? "हमारे पास 'हमारे बारे में' अनुभाग में सरकारी योजनाओं की जानकारी है। आपको वहां ले जा रहा हूँ।" : "We have information on government schemes in our About section. Navigating you there.";
      navigate('/about');
    } else if (lowerText.includes('visual') || lowerText.includes('blind') || lowerText.includes('दृष्टि') || lowerText.includes('अंधा')) {
      response = language === 'hi' ? "हमारे पास दृष्टिबाधित उम्मीदवारों के लिए विशेष भूमिकाएँ हैं। कृपया जॉब्स अनुभाग में 'दृष्टिबाधित' श्रेणी देखें।" : "We have specialized roles for visually impaired candidates. Please check the 'Visually Impaired' category in the Jobs section.";
      navigate('/job');
    } else if (lowerText.includes('hearing') || lowerText.includes('deaf') || lowerText.includes('सुनने') || lowerText.includes('बहरा')) {
      response = language === 'hi' ? "हमारे पास कम सुनने वाले उम्मीदवारों के लिए अवसर हैं। कृपया जॉब्स अनुभाग में 'कम सुनने वाले' श्रेणी देखें।" : "We have opportunities for hard-of-hearing candidates. Please check the 'Hard of Hearing' category in the Jobs section.";
      navigate('/job');
    } else if (lowerText.includes('register') || lowerText.includes('signup') || lowerText.includes('account') || lowerText.includes('पंजीकरण') || lowerText.includes('साइन अप')) {
      response = language === 'hi' ? "आप 'रजिस्टर' लिंक पर क्लिक करके पंजीकरण कर सकते हैं। मैं आपको पंजीकरण पृष्ठ पर ले जा रहा हूँ।" : "You can register by clicking the 'Register' link. I'll take you to the registration page.";
      navigate('/signUp');
    } else if (lowerText.includes('login') || lowerText.includes('sign in') || lowerText.includes('लॉगिन') || lowerText.includes('साइन इन')) {
      response = language === 'hi' ? "कृपया अपनी प्रोफ़ाइल तक पहुँचने और नौकरियों के लिए आवेदन करने के लिए लॉगिन करें।" : "Please login to access your profile and apply for jobs.";
      navigate('/');
    } else if (lowerText.includes('home') || lowerText.includes('घर') || lowerText.includes('होम')) {
      response = language === 'hi' ? "होम पेज पर वापस जा रहा हूँ।" : "Going back to the home page.";
      navigate('/home');
    } else if (lowerText.includes('profile') || lowerText.includes('प्रोफाइल')) {
      response = language === 'hi' ? "आपकी प्रोफ़ाइल खोल रहा हूँ।" : "Opening your profile.";
      navigate('/profile');
    } else if (lowerText.includes('contact') || lowerText.includes('about') || lowerText.includes('संपर्क') || lowerText.includes('बारे में')) {
      response = language === 'hi' ? "यहाँ हमारी संपर्क और हमारे बारे में जानकारी है।" : "Here is our contact and about information.";
      navigate('/about');
    }

    setTimeout(() => {
      const botMessage = { text: response, sender: 'bot' };
      setMessages(prev => [...prev, botMessage]);
      if (voiceMode) {
        speak(response);
      }
    }, 500);
  };

  const toggleListening = () => {
    if (!recognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
        handleSend(transcript);
      };
      recognition.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };
      recognition.onend = () => {
          setIsListening(false);
      }
    }
  };

  return (
    <div className={`chatbot-container ${isOpen ? 'open' : ''}`} ref={chatbotRef}>
      {!isOpen && (
        <button className="chatbot-toggle-btn" onClick={() => setIsOpen(true)} aria-label="Open Sahayak Chatbot">
          <span>💬 Sahayak</span>
        </button>
      )}
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-title">
                <span>Sahayak AI</span>
            </div>
            <div className="chatbot-controls">
                <button onClick={() => setVoiceMode(!voiceMode)} className={`icon-btn ${voiceMode ? 'active' : ''}`} title={voiceMode ? "Mute Voice" : "Enable Voice"}>
                    {voiceMode ? '🔊' : '🔇'}
                </button>
                <button onClick={() => setIsOpen(false)} className="close-btn" title="Close Chat">✖</button>
            </div>
          </div>
          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="chatbot-input-area">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={language === 'hi' ? "टाइप करें या बोलें..." : "Type or speak..."}
            />
            <button onClick={toggleListening} className={`icon-btn mic-btn ${isListening ? 'listening' : ''}`} title="Speak">
              🎤
            </button>
            <button onClick={handleSend} className="send-btn" title="Send">➤</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;