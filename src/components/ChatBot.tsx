import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, User, Sparkles, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  type: 'user' | 'bot';
  text: string;
  timestamp: Date;
  source?: string;
}

const knowledgeBase: Record<string, { answer: string; source: string }> = {
  'name': { answer: 'My name is Sunny Gajanan Bhatkar, but I go by Sunny Bhatkar.', source: 'About' },
  'education': { answer: 'I am pursuing a Bachelor of Engineering in Information Technology at Sipna College of Engineering & Technology, Amravati (2022-2026). I completed my HSC with 67.5% and SSC with 81.6% from Maharashtra State Board.', source: 'Education' },
  'skills': { answer: 'My technical skills include C, Java, HTML, CSS, JavaScript, and MySQL. My soft skills include Leadership, Decision Making, English Fluency, and Teamwork.', source: 'Skills' },
  'projects': { answer: 'I have built the Simon Says Game and an Electric Bicycle conversion project that was showcased at DIPEX 2023 where I received a Certificate of Appreciation.', source: 'Projects' },
  'experience': { answer: 'I worked as a Group Leader at SKS Audit Company for Automobile Audit, conducting quality & process audits for companies like Hero, Honda, Yamaha, and Tata.', source: 'Experience' },
  'certifications': { answer: 'I have certificates from DIPEX 2023 (Electric Bicycle), Kridayan 2023 (Basketball Winner), Kridayan 2025 (Volleyball Runner-up), and Flutter Workshop.', source: 'Certificates' },
  'achievements': { answer: 'My achievements include DIPEX 2023 Certificate of Appreciation for Electric Bicycle, Kridayan 2023 Basketball Champion (1st Place), and Kridayan 2025 Volleyball Runner-up.', source: 'Achievements' },
  'hobbies': { answer: 'I enjoy playing basketball, volleyball, cricket, outdoor games, exploring new places, reading, and creative activities.', source: 'About' },
  'contact': { answer: 'You can reach me at sunnybhatkar@gmail.com or WhatsApp at +91 8847732425.', source: 'Contact' },
  'college': { answer: 'I study at Sipna College of Engineering & Technology, Amravati. The official website is https://www.sipnaengg.ac.in/', source: 'Education' },
  'github': { answer: 'My GitHub profile is https://github.com/Sunny822004', source: 'Contact' },
  'linkedin': { answer: 'My LinkedIn profile is https://www.linkedin.com/in/sunny-bhatkar-3aaa4a259', source: 'Contact' },
  'instagram': { answer: 'My Instagram handle is @sunny_bhatkar_08 - https://www.instagram.com/sunny_bhatkar_08', source: 'Contact' },
  'dipex': { answer: 'I presented a converted electric bicycle at DIPEX 2023, a state-level exhibition organized by ABVP. The project received a Certificate of Appreciation.', source: 'Projects' },
  'kridayan': { answer: 'I won 1st place in Basketball at Kridayan 2023 and was Runner-up in Volleyball at Kridayan 2025. The IT Department also won the overall Kridayan trophy in 2025, first time in 8 years!', source: 'Achievements' },
  'electric bicycle': { answer: 'My Electric Bicycle project involved converting a standard bicycle to electric with a 36V 250W BLDC hub motor, 36V 7.5Ah Li-ion battery, achieving 25 km/h top speed and 30 km range.', source: 'Projects' },
};

function findAnswer(question: string): { answer: string; source: string } {
  const lowerQuestion = question.toLowerCase();
  
  // Check for keywords in the question
  for (const [key, value] of Object.entries(knowledgeBase)) {
    if (lowerQuestion.includes(key)) {
      return value;
    }
  }
  
  // Check for specific topics
  if (lowerQuestion.includes('hello') || lowerQuestion.includes('hi') || lowerQuestion.includes('hey')) {
    return { 
      answer: 'Hello! I am Sunny\'s AI assistant. How can I help you learn more about Sunny today?', 
      source: 'Greeting' 
    };
  }
  
  if (lowerQuestion.includes('who')) {
    return knowledgeBase.name;
  }
  
  if (lowerQuestion.includes('study') || lowerQuestion.includes('degree') || lowerQuestion.includes('school')) {
    return knowledgeBase.education;
  }
  
  if (lowerQuestion.includes('work') || lowerQuestion.includes('job') || lowerQuestion.includes('experience')) {
    return knowledgeBase.experience;
  }
  
  if (lowerQuestion.includes('game') || lowerQuestion.includes('simon')) {
    return knowledgeBase.projects;
  }
  
  if (lowerQuestion.includes('email') || lowerQuestion.includes('phone') || lowerQuestion.includes('reach') || lowerQuestion.includes('contact')) {
    return knowledgeBase.contact;
  }
  
  if (lowerQuestion.includes('award') || lowerQuestion.includes('win') || lowerQuestion.includes('trophy')) {
    return knowledgeBase.achievements;
  }
  
  // Default response
  return { 
    answer: 'I\'m not sure about that. You can explore the website to learn more about Sunny\'s education, skills, projects, and achievements. Or you can contact him directly at sunnybhatkar@gmail.com', 
    source: 'General' 
  };
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      type: 'bot',
      text: 'Hi! I\'m Sunny\'s AI assistant. Ask me anything about his education, skills, projects, DIPEX, Kridayan, or achievements!',
      timestamp: new Date(),
      source: 'Welcome'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI processing
    setTimeout(() => {
      const { answer, source } = findAnswer(userMessage.text);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: answer,
        timestamp: new Date(),
        source
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat toggle button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.3 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-4 sm:right-6 z-40 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-shadow"
        aria-label="Open chat"
        aria-expanded={isOpen}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-5 h-5" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              className="relative"
            >
              <MessageSquare className="w-5 h-5" />
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-36 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] sm:w-80 md:w-96 max-w-md bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-primary p-3 sm:p-4 flex items-center gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-primary-foreground text-sm sm:text-base truncate">Sunny&apos;s AI Assistant</h3>
                <p className="text-xs text-primary-foreground/70">Ask about projects, achievements, skills</p>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-primary-foreground/10 rounded-full transition-colors"
                aria-label="Close chat"
              >
                <X className="w-5 h-5 text-primary-foreground" />
              </button>
            </div>

            {/* Messages */}
            <ScrollArea className="h-60 sm:h-72 md:h-80 p-3 sm:p-4" ref={scrollRef}>
              <div className="space-y-3 sm:space-y-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-2 sm:gap-3 ${
                      message.type === 'user' ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.type === 'user' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {message.type === 'user' ? <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                    </div>
                    <div className={`max-w-[80%] ${
                      message.type === 'user' ? 'text-right' : ''
                    }`}>
                      <div className={`inline-block p-2.5 sm:p-3 rounded-2xl text-sm ${
                        message.type === 'user'
                          ? 'bg-primary text-primary-foreground rounded-br-md'
                          : 'bg-muted text-foreground rounded-bl-md'
                      }`}>
                        {message.text}
                      </div>
                      {message.source && message.type === 'bot' && (
                        <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
                          Source: {message.source}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-2 sm:gap-3"
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-muted flex items-center justify-center">
                      <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <div className="bg-muted p-2.5 sm:p-3 rounded-2xl rounded-bl-md">
                      <motion.div
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="flex gap-1"
                      >
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-muted-foreground rounded-full" />
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-muted-foreground rounded-full" />
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-muted-foreground rounded-full" />
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-3 sm:p-4 border-t border-border bg-card">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ask about Sunny..."
                  className="flex-1 text-sm"
                />
                <Button 
                  onClick={handleSend} 
                  size="icon"
                  disabled={!inputValue.trim() || isTyping}
                  className="flex-shrink-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-2 text-center">
                Try: &quot;What are your skills?&quot; or &quot;Tell me about DIPEX&quot;
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
