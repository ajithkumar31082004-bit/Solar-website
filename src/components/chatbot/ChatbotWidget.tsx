import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, Send, Mic, MicOff, X, MessageSquare, Sparkles, Volume2 } from 'lucide-react'

interface Message {
  id: string
  sender: 'user' | 'bot'
  text: string
  time: string
}

const suggestedPrompts = [
  'What is the price of 5kW solar system?',
  'How do I claim government subsidy?',
  'Calculate my EMI for 3L loan',
  'What is panel warranty period?',
]

const ChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: '☀️ Hi! I am SolarTech AI Assistant. Ask me anything about solar installation, government subsidies, pricing, or product specs!',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ])
  const [input, setInput] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const [speechEnabled, setSpeechEnabled] = useState(false)

  const speakText = (text: string) => {
    if (!speechEnabled || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 1.0
    utterance.pitch = 1.0
    window.speechSynthesis.speak(utterance)
  }

  const generateBotReply = (query: string) => {
    const q = query.toLowerCase()
    
    // Check for pincode match (e.g. 400001, 560001, 110001, 380001)
    const pincodeMatch = q.match(/\b\d{6}\b/)
    if (pincodeMatch) {
      const pin = pincodeMatch[0]
      const prefix = pin.substring(0, 2)
      let discom = 'Local State DISCOM'
      let subsidyRate = '40% for <3kW systems'

      if (prefix === '40' || prefix === '41') discom = 'MSEDCL / Adani Electricity Mumbai'
      else if (prefix === '56' || prefix === '57') discom = 'BESCOM Bengaluru'
      else if (prefix === '11') discom = 'BSES / TATA Power Delhi'
      else if (prefix === '38' || prefix === '39') discom = 'UGVCL / DGVCL Gujarat'
      else if (prefix === '60' || prefix === '62') discom = 'TANGEDCO Tamil Nadu'

      return `📍 Pincode ${pin} belongs to ${discom} jurisdiction. Good news! SolarTech is fully empanelled with ${discom}. You qualify for ${subsidyRate} under the PM-KUSUM scheme with net metering support.`
    }

    if (q.includes('price') || q.includes('cost') || q.includes('5kw')) {
      return 'A complete 5kW home solar system starts around ₹2,95,000 before government subsidy. With the PM-KUSUM 20% subsidy, net cost comes down to approx ₹2,36,000.'
    } else if (q.includes('subsidy') || q.includes('kusum') || q.includes('government')) {
      return 'Under government schemes, residential rooftop installations get up to 40% subsidy for systems up to 3kW and 20% for 3kW-10kW systems! Type your 6-digit Pincode to check your local DISCOM.'
    } else if (q.includes('warranty') || q.includes('guarantee')) {
      return 'All our Tier-1 solar panels come with a 25-year performance warranty. Inverters carry 5 to 10-year warranties with Annual Maintenance Contracts available.'
    } else if (q.includes('emi') || q.includes('loan')) {
      return 'We offer 0% down-payment solar loans with EMIs starting at ₹2,500/month across leading banks like SBI, HDFC, and ICICI.'
    } else {
      return `Thanks for asking about "${query}". SolarTech provides end-to-end solar solutions with AI monitoring. You can enter your 6-digit pincode for local DISCOM eligibility or request a call!`
    }
  }

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input
    if (!query.trim()) return

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages(prev => [...prev, userMsg])
    if (!textToSend) setInput('')

    setIsTyping(true)
    setTimeout(() => {
      const reply = generateBotReply(query)
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      setMessages(prev => [...prev, botMsg])
      setIsTyping(false)
      speakText(reply)
    }, 1000)
  }

  // Voice Input using browser SpeechRecognition if available
  const toggleVoice = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser.')
      return
    }

    if (isListening) {
      setIsListening(false)
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.start()
    setIsListening(true)

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      setInput(transcript)
      setIsListening(false)
      handleSend(transcript)
    }

    recognition.onerror = () => setIsListening(false)
    recognition.onend = () => setIsListening(false)
  }

  return (
    <div className="chatbot-widget-container fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="chatbot-window w-[calc(100vw-2rem)] max-w-[380px] sm:w-96 h-[500px] glass-card flex flex-col shadow-2xl border border-white/20 mb-4 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-[#0F172A] to-[#1E293B] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FDB813] to-[#FF8C42] flex items-center justify-center">
                  <Bot size={18} className="text-[#0F172A]" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm flex items-center gap-1.5">
                    SolarTech AI Assistant <Sparkles size={12} className="text-[#FDB813]" />
                  </div>
                  <div className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Online
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSpeechEnabled(!speechEnabled)}
                  className={`p-1.5 rounded-lg border transition-colors ${
                    speechEnabled ? 'bg-[#FDB813]/20 border-[#FDB813] text-[#FDB813]' : 'text-white/40 border-transparent hover:text-white'
                  }`}
                  title={speechEnabled ? 'Voice Output ON' : 'Voice Output OFF'}
                >
                  <Volume2 size={16} />
                </button>
                <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white">
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[var(--bg-primary)]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-gradient-to-r from-[#FDB813] to-[#FF8C42] text-[#0F172A] font-medium rounded-br-none'
                        : 'glass-card border border-[var(--border-color)] text-[var(--text-primary)] rounded-bl-none'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[9px] text-[var(--text-muted)] mt-1 px-1">{m.time}</span>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1.5 glass-card p-3 rounded-2xl w-16 text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FDB813] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FDB813] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FDB813] animate-bounce [animation-delay:0.4s]" />
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggested Prompts */}
            <div className="px-3 py-2 bg-[var(--bg-secondary)] border-t border-[var(--border-color)] flex gap-1.5 overflow-x-auto no-scrollbar">
              {suggestedPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => handleSend(p)}
                  className="px-2.5 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap bg-white/5 border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[#FDB813] transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <div className="p-3 bg-[var(--bg-secondary)] border-t border-[var(--border-color)] flex items-center gap-2">
              <button
                type="button"
                onClick={toggleVoice}
                className={`p-2 rounded-xl border transition-colors ${
                  isListening ? 'bg-red-500 text-white border-red-500 animate-pulse' : 'bg-white/5 text-[var(--text-muted)] border-[var(--border-color)] hover:text-[#FDB813]'
                }`}
              >
                {isListening ? <MicOff size={16} /> : <Mic size={16} />}
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your question..."
                className="input-premium py-2 text-xs flex-1"
              />
              <button
                onClick={() => handleSend()}
                className="p-2.5 rounded-xl bg-gradient-to-r from-[#FDB813] to-[#FF8C42] text-[#0F172A] font-bold"
              >
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FDB813] to-[#FF8C42] text-[#0F172A] shadow-solar flex items-center justify-center font-bold"
      >
        {isOpen ? <X size={24} /> : <Bot size={28} />}
      </motion.button>
    </div>
  )
}

export default ChatbotWidget
