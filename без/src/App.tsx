import { useState, useRef, useCallback, useEffect } from 'react';
import BenCharacter from './components/BenCharacter';
import ChatBubble from './components/ChatBubble';
import PhoneUI from './components/PhoneUI';

const RESPONSES = ['Да', 'Нет', 'Больше', 'Меньше', 'Возможно'];

const RESPONSE_SOUNDS: Record<string, string> = {
  'Да': 'Да!',
  'Нет': 'Нет!',
  'Больше': 'Больше!',
  'Меньше': 'Меньше!',
  'Возможно': 'Возможно...',
};

type ChatMessage = {
  id: number;
  text: string;
  isUser: boolean;
};

export default function App() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [benState, setBenState] = useState<'idle' | 'listening' | 'thinking' | 'talking'>('idle');
  const [isListening, setIsListening] = useState(false);
  const [currentResponse, setCurrentResponse] = useState('');
  const msgIdRef = useRef(0);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const speak = useCallback((text: string) => {
    return new Promise<void>((resolve) => {
      const utterance = new SpeechSynthesisUtterance(RESPONSE_SOUNDS[text] || text);
      utterance.lang = 'ru-RU';
      utterance.rate = 0.9;
      utterance.pitch = 0.6;
      utterance.volume = 1;

      // Try to find a Russian voice
      const voices = speechSynthesis.getVoices();
      const ruVoice = voices.find(v => v.lang.startsWith('ru'));
      if (ruVoice) utterance.voice = ruVoice;

      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();
      speechSynthesis.speak(utterance);
    });
  }, []);

  const getRandomResponse = () => {
    return RESPONSES[Math.floor(Math.random() * RESPONSES.length)];
  };

  const handleAsk = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: ++msgIdRef.current,
      text: text.trim(),
      isUser: true,
    };
    setMessages(prev => [...prev, userMsg]);
    setQuestion('');

    // Ben starts thinking
    setBenState('thinking');
    setCurrentResponse('');

    // Random thinking delay
    await new Promise(r => setTimeout(r, 800 + Math.random() * 1200));

    const response = getRandomResponse();
    setCurrentResponse(response);
    setBenState('talking');

    const benMsg: ChatMessage = {
      id: ++msgIdRef.current,
      text: response,
      isUser: false,
    };
    setMessages(prev => [...prev, benMsg]);

    // Speak the response
    await speak(response);

    setBenState('idle');
    setCurrentResponse('');
  }, [speak]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (benState === 'thinking' || benState === 'talking') return;
    handleAsk(question);
  };

  const toggleVoiceInput = useCallback(() => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      setBenState('idle');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Ваш браузер не поддерживает голосовой ввод. Используйте Chrome.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'ru-RU';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setBenState('listening');
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQuestion(transcript);
      setIsListening(false);
      handleAsk(transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
      setBenState('idle');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [isListening, handleAsk]);

  // Load voices
  useEffect(() => {
    speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-900 via-green-800 to-emerald-900 flex items-center justify-center p-4 overflow-hidden">
      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/5 animate-float"
            style={{
              width: `${Math.random() * 20 + 5}px`,
              height: `${Math.random() * 20 + 5}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 5}s`,
            }}
          />
        ))}
      </div>

      <PhoneUI>
        {/* Ben character area */}
        <div className="relative flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-amber-50 to-orange-50 overflow-hidden min-h-0">
          {/* Lab background */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 text-4xl">🧪</div>
            <div className="absolute top-8 right-6 text-3xl">⚗️</div>
            <div className="absolute bottom-20 left-8 text-2xl">📚</div>
            <div className="absolute top-20 left-1/2 text-2xl">🔬</div>
          </div>

          <BenCharacter state={benState} response={currentResponse} />
        </div>

        {/* Chat area */}
        <div className="bg-white/95 backdrop-blur-sm flex flex-col" style={{ height: '280px' }}>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2 min-h-0">
            {messages.length === 0 && (
              <div className="text-center text-gray-400 text-sm mt-4">
                <p className="text-2xl mb-2">👋</p>
                <p>Задай Бену любой вопрос!</p>
                <p className="text-xs mt-1">Он ответит голосом 🔊</p>
              </div>
            )}
            {messages.map(msg => (
              <ChatBubble key={msg.id} message={msg.text} isUser={msg.isUser} />
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Input area */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-gray-100 flex gap-2 items-center">
            <button
              type="button"
              onClick={toggleVoiceInput}
              className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-300'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
              title="Голосовой ввод"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" x2="12" y1="19" y2="22" />
              </svg>
            </button>
            <input
              type="text"
              value={question}
              onChange={e => setQuestion(e.target.value)}
              placeholder={isListening ? 'Слушаю...' : 'Задай вопрос Бену...'}
              disabled={benState === 'thinking' || benState === 'talking'}
              className="flex-1 px-4 py-2 rounded-full bg-gray-100 border-0 focus:outline-none focus:ring-2 focus:ring-green-400 text-sm disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!question.trim() || benState === 'thinking' || benState === 'talking'}
              className="shrink-0 w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center hover:bg-green-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-green-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" x2="11" y1="2" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>
      </PhoneUI>
    </div>
  );
}
