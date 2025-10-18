
import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage, FaqItem } from '../types';
import { FAQS } from '../constants';
import { getChatbotResponse } from '../services/geminiService';
import { SendIcon } from './icons/SendIcon';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { InstagramIcon } from './icons/InstagramIcon';
import { FacebookIcon } from './icons/FacebookIcon';

interface ChatbotProps {
  onClose: () => void;
}

// Helper function to find the best FAQ match based on keyword overlap
const findBestFaqMatch = (userInput: string): FaqItem | null => {
    const userWords = new Set(userInput.toLowerCase().replace(/[?.,]/g, '').split(' ').filter(w => w.length > 2));
    if (userWords.size === 0) return null;

    let bestMatch: FaqItem | null = null;
    let maxScore = 0;

    for (const faq of FAQS) {
        const faqWords = new Set(faq.question.toLowerCase().replace(/[?.,]/g, '').split(' '));
        let score = 0;
        for (const word of userWords) {
            if (faqWords.has(word)) {
                score++;
            }
        }
        
        const normalizedScore = score / userWords.size;
        // A threshold of 0.6 means at least 60% of significant user words must match.
        if (normalizedScore > maxScore && normalizedScore >= 0.6) { 
            maxScore = normalizedScore;
            bestMatch = faq;
        }
    }
    return bestMatch;
};


const Chatbot: React.FC<ChatbotProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, text: "Hello! How can I help you today? You can ask me anything about Saylani's courses or type 'FAQ' to see common questions.", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    const trimmedInput = input.trim();
    if (trimmedInput === '' || isLoading) return;

    const userMessage: ChatMessage = { id: Date.now(), text: trimmedInput, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Handle 'faq' command
    if (trimmedInput.toLowerCase() === 'faq') {
      const faqMessage: ChatMessage = {
        id: Date.now() + 1,
        text: 'Here are some frequently asked questions. Click one to see the answer:',
        sender: 'bot',
        type: 'faq-options',
        options: FAQS.map(f => f.question)
      };
      setMessages(prev => [...prev, faqMessage]);
      setIsLoading(false);
      return;
    }

    // Check for a direct FAQ match first
    const matchedFaq = findBestFaqMatch(trimmedInput);
    if (matchedFaq) {
        setTimeout(() => { // Simulate bot "thinking" for better UX
            const botMessage: ChatMessage = { id: Date.now() + 1, text: matchedFaq.answer, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);
            setIsLoading(false);
        }, 500);
    } else {
        // If no FAQ match, fall back to Gemini API
        try {
            const responseText = await getChatbotResponse(trimmedInput);
            const botMessage: ChatMessage = { id: Date.now() + 1, text: responseText, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error('Gemini API error:', error);
            const errorMessage: ChatMessage = { id: Date.now() + 1, text: 'Sorry, I am having trouble connecting. Please try again later.', sender: 'bot' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }
  };
  
  const handleFaqClick = (question: string) => {
     const userMessage: ChatMessage = { id: Date.now(), text: question, sender: 'user' };
     const answer = FAQS.find(faq => faq.question === question)?.answer || "Sorry, I couldn't find an answer.";
     const botMessage: ChatMessage = { id: Date.now() + 1, text: answer, sender: 'bot' };
     setMessages(prev => [...prev, userMessage, botMessage]);
  }

  return (
    <div className="fixed bottom-24 right-6 w-full max-w-sm h-[70vh] max-h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col transition-transform duration-300 transform origin-bottom-right">
      <header className="bg-primary text-white p-4 rounded-t-2xl flex justify-between items-center">
        <div>
          <h3 className="font-bold text-lg">AI Support Assistant</h3>
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-xs">Also on:</span>
            <WhatsAppIcon />
            <InstagramIcon />
            <FacebookIcon />
          </div>
        </div>
        <button onClick={onClose} className="p-1 rounded-full hover:bg-white/20">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </header>
      
      <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex my-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
             {msg.type === 'faq-options' ? (
                <div className="bg-gray-200 text-dark p-3 rounded-lg max-w-xs">
                    <p className="mb-2">{msg.text}</p>
                    <div className="space-y-2">
                        {msg.options?.map((opt, index) => (
                            <button key={index} onClick={() => handleFaqClick(opt)} className="w-full text-left bg-white p-2 rounded-md hover:bg-secondary hover:text-white transition-colors text-sm">
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>
             ) : (
                <div className={`px-4 py-2 rounded-2xl max-w-xs break-words ${msg.sender === 'user' ? 'bg-secondary text-white rounded-br-none' : 'bg-gray-200 text-dark rounded-bl-none'}`}>
                  {msg.text}
                </div>
             )}
          </div>
        ))}
         {isLoading && (
            <div className="flex justify-start my-2">
                <div className="bg-gray-200 text-dark p-3 rounded-lg max-w-xs flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                </div>
            </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 border-t bg-white rounded-b-2xl">
        <div className="flex items-center bg-gray-100 rounded-full p-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-transparent px-4 py-2 text-dark focus:outline-none"
            disabled={isLoading}
          />
          <button onClick={handleSend} disabled={isLoading || !input.trim()} className="bg-primary text-white p-2 rounded-full disabled:bg-gray-400 hover:bg-secondary transition-colors">
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
