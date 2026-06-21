import React, { useState, useEffect, useRef } from 'react';
import { X, Send, User, Sparkles, MessageSquare, Flame, MapPin, Dumbbell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

interface AIAdvisorProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIAdvisor({ isOpen, onClose }: AIAdvisorProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Hello! High-performance athlete or gym builder. I'm your Bavidex Fitness Consultant. Tell me your workout goals, the space you have in your home or facility, and I'll lay out the ultimate custom gym assembly recommendation for you! 🇳🇬💪",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Form selections to refine AI advice
  const [goal, setGoal] = useState('muscle-gain');
  const [space, setSpace] = useState('home-garage');
  const [experience, setExperience] = useState('intermediate');
  const [budget, setBudget] = useState('750000');
  const [showConfig, setShowConfig] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() && showConfig === false) return;

    let textToSend = inputText;
    // If config options are showing, we submit a customized prompt summarizing choices
    if (showConfig) {
      const goalLabel = goal === 'cardio' ? 'Cardiovascular endurance' : goal === 'muscle-gain' ? 'Hardcore strength / hypertrophy' : 'General calorie burning / weight loss';
      const spaceLabel = space === 'compact' ? 'Tight bedroom corner' : space === 'home-garage' ? 'Home garage or dedicated spare room' : 'Full commercial gym studio';
      
      textToSend = `Hello! I would like recommendations. My ultimate goal is: "${goalLabel}". The room size available is: "${spaceLabel}". My experience level is: "${experience}" and I have a budget range of around ₦${Number(budget).toLocaleString()}. Please advise some machinery!`;
      setShowConfig(false);
    }

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: 'user',
      text: textToSend === inputText ? textToSend : `Analyzed Gym Setup Survey (Goal: ${goal}, Budget: ₦${Number(budget).toLocaleString()})`,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/advisor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          goal: goal,
          workspace: space,
          experience: experience,
          budget: budget,
          messages: [...messages, userMsg].map((m) => ({ sender: m.sender, text: m.text }))
        })
      });

      const text = await response.text();
      let data: any = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch (parseErr) {
        console.error('Failed to parse advisor response as JSON:', parseErr);
        throw new Error('Received an invalid or empty response from the server.');
      }

      if (response.ok && data.content) {
        setMessages((prev) => [
          ...prev,
          {
            id: Math.random().toString(),
            sender: 'ai',
            text: data.content,
            timestamp: new Date()
          }
        ]);
      } else {
        throw new Error(data.error || 'Failed response');
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'ai',
          text: "Our Bavidex AI training system is experiencing peak traffic! You can learn more about individual machines by reviewing the Shop catalog directly, or talk directly with our sales team via WhatsApp by clicking the phone line above.",
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            id="ai-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-xs cursor-pointer"
          />

          {/* AI Advisor Panel */}
          <motion.div
            id="ai-panel"
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed inset-x-4 bottom-4 md:inset-auto md:right-8 md:bottom-8 md:w-[480px] h-[650px] bg-white rounded-2xl shadow-2xl border border-gray-100 z-55 flex flex-col overflow-hidden select-none"
          >
            {/* Header branding */}
            <div className="bg-gradient-to-r from-brand-dark to-zinc-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-red rounded-xl flex items-center justify-center shadow-lg relative">
                  <Sparkles className="w-5 h-5 text-white animate-spin-slow" />
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-brand-dark"></span>
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-sm tracking-wide uppercase">Bavidex AI Advisor</h3>
                  <p className="text-[10px] text-green-400 font-mono tracking-wider flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-ping"></span> ONLINE • EXPERT COPILOT
                  </p>
                </div>
              </div>
              <button
                id="close-ai-bot"
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body & Scroll area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 flex flex-col">
              
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-2.5 max-w-[85%] ${
                    m.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs ${
                      m.sender === 'user' ? 'bg-zinc-800 text-white' : 'bg-red-50 text-brand-red border border-red-100'
                    }`}
                  >
                    {m.sender === 'user' ? <User className="w-4 h-4" /> : <Dumbbell className="w-4 h-4" />}
                  </div>
                  <div
                    className={`rounded-2xl p-3.5 text-xs inline-block leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-brand-dark text-white rounded-tr-none text-right'
                        : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none pr-6 text-left whitespace-pre-wrap'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-2.5 self-start max-w-[80%]">
                  <div className="w-8 h-8 rounded-full bg-red-50 border border-red-100 flex items-center justify-center text-brand-red">
                    <Dumbbell className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <div className="bg-white rounded-2xl rounded-tl-none p-3.5 shadow-sm border border-gray-100 text-xs text-gray-500 font-mono tracking-widest flex items-center gap-1.5">
                    Analyzing biomechanics
                    <span className="animate-bounce delay-75">.</span>
                    <span className="animate-bounce delay-150">.</span>
                    <span className="animate-bounce delay-300">.</span>
                  </div>
                </div>
              )}

              {/* SURVEY SYSTEM FOR NEW USERS */}
              {showConfig && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-4 rounded-xl border border-gray-200 shadow-md space-y-4 self-center w-full max-w-sm"
                >
                  <div className="border-b border-gray-50 pb-2 text-center">
                    <h4 className="font-heading font-extrabold text-sm text-gray-800">Gym Build configurator</h4>
                    <p className="text-[10px] text-gray-400">Specify preferences to formulate model suggestions</p>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Workout Goal</label>
                      <select
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 p-2 rounded-lg outline-none font-mono text-[11px]"
                      >
                        <option value="muscle-gain">Muscle Hypertrophy & Hardcore lifting</option>
                        <option value="cardio">Cardiovascular Endurance & Weight cuts</option>
                        <option value="multipurpose">Multi-functional Wellness & Joint protection</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Available Room Area</label>
                      <select
                        value={space}
                        onChange={(e) => setSpace(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 p-2 rounded-lg outline-none font-mono text-[11px]"
                      >
                        <option value="compact">Compact Space (under-desk / workspace)</option>
                        <option value="home-garage">Dedicated Garage Room (Medium-size)</option>
                        <option value="commercial">Commercial Gym Center (Ultra large)</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Nigeria Budget Target (Naira)</label>
                      <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 p-2 rounded-lg outline-none font-mono text-[11px]"
                      >
                        <option value="150000">Under ₦200,000</option>
                        <option value="450000">₦200,000 - ₦500,000</option>
                        <option value="900000">₦500,000 - ₦1,000,000</option>
                        <option value="2000000">₦1,000,000+ Premium stacks</option>
                      </select>
                    </div>
                  </div>

                  <button
                    id="submit-survey-btn"
                    onClick={() => handleSendMessage()}
                    className="w-full bg-brand-red hover:bg-brand-crimson text-white font-heading font-extrabold py-2.5 rounded-lg text-xs transition-colors tracking-wider uppercase cursor-pointer"
                  >
                    Build Custom Recommendation!
                  </button>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Footer bar */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-gray-100 flex gap-2 items-center bg-white">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={showConfig}
                placeholder={showConfig ? "Please submit configuration first..." : "Ask your workout advisor..."}
                className="flex-1 bg-gray-50 border border-gray-200 pl-3.5 pr-2 py-2.5 rounded-xl text-xs outline-none focus:bg-white focus:border-brand-red transition-all disabled:opacity-50"
              />
              <button
                id="send-ai-message"
                type="submit"
                disabled={showConfig || !inputText.trim() || isLoading}
                className="p-2.5 bg-brand-dark hover:bg-brand-red text-white rounded-xl transition-all disabled:opacity-40 cursor-pointer flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
