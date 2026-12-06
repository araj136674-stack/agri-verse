import { useState, useRef, useEffect } from 'react';
import { t } from '../i18n';
import { callGeminiText } from '../utils/api';

const SYSTEM_PROMPT = `You are an AI farming assistant for Indian farmers. Answer questions about:
- Crop cultivation, diseases, pests, fertilizers
- Weather-related farming advice
- Soil health, irrigation, organic farming
- Government schemes, subsidies, MSP
- Market prices, mandi info
- Seasonal farming calendar

Reply in BOTH Hindi and English. Be practical, concise, and farmer-friendly. Use simple language.`;

export default function Chatbot({ lang }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [listening, setListening] = useState(false);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
      recognitionRef.current.interimResults = false;
      recognitionRef.current.maxAlternatives = 1;

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(prev => prev + (prev ? ' ' : '') + transcript);
        setListening(false);
      };

      recognitionRef.current.onerror = () => setListening(false);
      recognitionRef.current.onend = () => setListening(false);
    }
  }, [lang]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const startListening = () => {
    if (recognitionRef.current && !listening) {
      try {
        setListening(true);
        recognitionRef.current.start();
      } catch (err) {
        setListening(false);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && listening) {
      recognitionRef.current.stop();
      setListening(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);
    setError('');

    try {
      const prompt = `${SYSTEM_PROMPT}\n\nUser question: ${userMsg}\n\nReply in Hindi and English:`;
      const response = await callGeminiText(prompt);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (err) {
      setError(err.message);
      setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-280px)] min-h-[400px] rounded-xl overflow-hidden" style={{ background: 'var(--color-paper)', border: '1px solid var(--color-rule)' }}>
      {/* Header */}
      <div className="p-4 flex items-center justify-between" style={{ background: 'var(--color-paper-2)', borderBottom: '1px solid var(--color-rule)' }}>
        <h2 className="text-lg font-bold flex items-center gap-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-ink)' }}>
          <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: 'var(--color-info)', color: 'var(--color-accent-ink)' }}>Ai</span>
          {t(lang, 'chatbot')}
        </h2>
        <button
          onClick={listening ? stopListening : startListening}
          disabled={!recognitionRef.current}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1 ${
            listening ? 'animate-pulse' : ''
          }`}
          style={{
            background: listening ? 'var(--color-error)' : recognitionRef.current ? 'var(--color-info)' : 'var(--color-paper)',
            color: listening || recognitionRef.current ? 'var(--color-accent-ink)' : 'var(--color-ink-2)',
            opacity: recognitionRef.current ? 1 : 0.5,
          }}
          title={recognitionRef.current ? (listening ? 'Listening...' : t(lang, 'voiceInput')) : 'Not supported'}
        >
          <span className="text-xs font-bold">{listening ? 'STOP' : 'MIC'}</span>
          <span className="hidden sm:inline">{listening ? '...' : t(lang, 'voiceInput')}</span>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={messagesEndRef}>
        {messages.length === 0 && (
          <div className="text-center py-8" style={{ color: 'var(--color-ink-2)' }}>
            <p className="font-medium">{t(lang, 'chatbotDesc')}</p>
            <p className="text-sm mt-1">Examples: "Tomato leaf spots treatment"</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className="max-w-[80%] px-4 py-2 rounded-2xl text-sm"
              style={{
                background: msg.role === 'user' ? 'var(--color-accent)' : 'var(--color-paper-2)',
                color: msg.role === 'user' ? 'var(--color-accent-ink)' : 'var(--color-ink)',
                border: msg.role === 'assistant' ? '1px solid var(--color-rule)' : 'none',
                borderRadius: msg.role === 'user' ? '1rem 1rem 0.25rem 1rem' : '1rem 1rem 1rem 0.25rem',
              }}
            >
              <div className="whitespace-pre-wrap">{msg.content}</div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="px-4 py-2 rounded-2xl rounded-bl-sm animate-pulse" style={{ background: 'var(--color-paper-2)', border: '1px solid var(--color-rule)' }}>
              <span className="flex items-center gap-1" style={{ color: 'var(--color-ink-2)' }}>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                {t(lang, 'loading')}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="p-3 text-sm flex items-center justify-between px-4" style={{ background: 'var(--color-error)', color: 'var(--color-accent-ink)', borderTop: '1px solid var(--color-rule)' }}>
          <span>! {error}</span>
        </div>
      )}

      {/* Input */}
      <div className="p-3" style={{ borderTop: '1px solid var(--color-rule)' }}>
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t(lang, 'askQuestion')}
            rows={1}
            className="flex-1 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 resize-none max-h-24"
            style={{ 
              background: 'var(--color-paper-2)', 
              border: '1px solid var(--color-rule)',
              color: 'var(--color-ink)',
            }}
            disabled={loading}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="px-4 py-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 flex items-center"
            style={{ 
              background: 'var(--color-accent)', 
              color: 'var(--color-accent-ink)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
          >
            <span className="text-xs font-bold">SEND</span>
          </button>
        </div>
      </div>
    </div>
  );
}