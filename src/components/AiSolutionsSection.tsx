import { useState, useRef, useEffect } from 'react';
import { Send, RotateCcw, MessageSquare } from 'lucide-react';
import { AI_CAPABILITIES } from '../data/portfolioConfig';
import {
  BEN_HR_SAMPLE_PROMPTS,
  matchBenHrResponse,
} from '../data/benHrKnowledge';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  topic?: string;
  policyRef?: string;
  followUps?: string[];
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    topic: 'BEN HR Demonstration Ready',
    policyRef: 'Sample HR Policy Knowledge Base · Simulated Mode',
    text: 'Welcome to the BEN HR interactive demonstration. Ask a question about annual leave, hybrid working, sick leave reporting, onboarding, training support, performance reviews, grievances, or employee GDPR privacy—or choose one of the sample prompts below.',
    followUps: BEN_HR_SAMPLE_PROMPTS.slice(0, 3),
  },
];

const BEN_HR_ARCHITECTURE_POINTS = [
  {
    label: 'The Business Problem',
    detail:
      'HR teams routinely absorb high volumes of repetitive employee enquiries regarding leave balances, policy handbooks, absence reporting, and workplace procedures—diverting specialist time away from strategic people initiatives.',
  },
  {
    label: 'The Solution & Purpose',
    detail:
      'BEN HR is an AI-powered HR assistant conceived to translate static policy documents into instant, consistent, plain-language employee guidance available whenever staff need clarity.',
  },
  {
    label: 'Employee Self-Service & Accessibility',
    detail:
      'Employees receive immediate answers without hunting through lengthy PDF handbooks or waiting for email responses, improving policy awareness across hybrid and multi-site teams.',
  },
  {
    label: 'AI-Powered Question Answering & Business Value',
    detail:
      'Structured natural-language routing retrieves relevant policy clauses with clear reference citations—reducing routine ticket load, promoting consistent compliance, and strengthening employee experience.',
  },
];

export default function AiSolutionsSection() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (promptText?: string) => {
    const query = (promptText ?? input).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: query,
    };

    const result = matchBenHrResponse(query);
    const botMsg: ChatMessage = {
      id: `bot-${Date.now() + 1}`,
      role: 'assistant',
      topic: result.topic,
      policyRef: result.policyRef,
      text: result.answer,
      followUps: result.followUps,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleReset = () => {
    setMessages(INITIAL_MESSAGES);
    setInput('');
  };

  return (
    <section id="ai-solutions" className="bg-[#F4F2EC] py-20 lg:py-24 border-b border-[#E4DFD4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: AI Solutions & Automation Overview */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#8B6C32] tracking-wide">
            Artificial Intelligence &amp; Automation
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B162C] mt-2 leading-tight">
            Practical AI engineered to simplify processes, sharpen decisions, and elevate productivity.
          </h2>
          <p className="text-[15px] text-[#333C4B] leading-relaxed mt-4">
            Rather than treating artificial intelligence as an abstract trend, I apply AI directly to recurring organisational workflows—combining business analysis, domain governance, and modern automation to deliver tangible operational value.
          </p>
        </div>

        {/* 8 AI Capabilities Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {AI_CAPABILITIES.map((cap, idx) => (
            <div
              key={cap.title}
              className="bg-white border border-[#E4DFD4] rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <span className="font-data text-xs text-[#8B6C32]">
                  0{idx + 1}.
                </span>
                <h3 className="text-base font-semibold text-[#0B162C] mt-2">
                  {cap.title}
                </h3>
                <p className="text-sm text-[#4A5568] leading-relaxed mt-2">
                  {cap.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Part 2: Featured Project — BEN HR AI Chatbot */}
        <div id="ben-hr" className="mt-20 pt-16 border-t border-[#DED8CA]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#8B6C32] tracking-wide">
                Featured AI Project · Conversational HR Self-Service
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#0B162C] mt-2">
                BEN HR – AI-Powered HR Policy Chatbot
              </h3>
              <p className="text-[15px] text-[#333C4B] leading-relaxed mt-3">
                An AI-powered HR chatbot designed to answer employee questions relating to an organisation&apos;s HR policies, procedures, and workplace information—bringing rapid self-service accessibility to everyday people operations.
              </p>
            </div>
            <p className="text-xs text-[#5A6475] font-medium">
              Employee Self-Service · Policy Q&amp;A · HR Information Accessibility
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Business Case & Project Breakdown */}
            <div className="lg:col-span-5 space-y-6">
              {BEN_HR_ARCHITECTURE_POINTS.map((point, index) => (
                <div
                  key={point.label}
                  className={
                    index < BEN_HR_ARCHITECTURE_POINTS.length - 1
                      ? 'pb-6 border-b border-[#E2DDD1]'
                      : ''
                  }
                >
                  <h4 className="text-sm font-semibold text-[#0B162C]">
                    0{index + 1}. {point.label}
                  </h4>
                  <p className="text-sm text-[#4A5568] leading-relaxed mt-1.5">
                    {point.detail}
                  </p>
                </div>
              ))}

              <div className="pt-4 border-t border-[#E2DDD1]">
                <p className="text-xs font-semibold text-[#5A6475] mb-3">
                  Try Sample HR Questions in the Simulator
                </p>
                <div className="flex flex-wrap gap-2">
                  {BEN_HR_SAMPLE_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleSend(prompt)}
                      className="text-left text-xs text-[#0B162C] bg-white hover:bg-[#0B162C] hover:text-[#FAFAF8] border border-[#D8D2C5] rounded-md px-3 py-2 transition-colors duration-150"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Interactive BEN HR Demonstration Console */}
            <div className="lg:col-span-7 bg-white border border-[#DED8CA] rounded-xl overflow-hidden flex flex-col">
              {/* Honest Demonstration Header */}
              <div className="bg-[#0B162C] text-[#FAFAF8] px-5 py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#172A4E] border border-[#C9A96E]/40 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4 text-[#DFC48D]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#FAFAF8] truncate">
                      BEN HR Interactive Demonstration
                    </p>
                    <p className="text-xs text-[#CBD5E1] truncate">
                      Simulated Demo · Sample HR Policy Set (Not connected to a live company database)
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#DFC48D] hover:bg-[#172A4E] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Explicit Transparency Banner */}
              <div className="px-5 py-2.5 bg-[#FAF8F2] border-b border-[#ECE8DF] text-xs text-[#5A6475]">
                <strong className="font-semibold text-[#0B162C]">Demonstration Notice:</strong>{' '}
                Responses below come from a curated sample HR handbook to demonstrate conversational UX and policy retrieval. No live employee records or confidential corporate databases are connected.
              </div>

              {/* Message Thread */}
              <div
                ref={chatScrollRef}
                className="p-5 space-y-4 h-[380px] overflow-y-auto bg-[#FCFCFA]"
                aria-live="polite"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-[#0B162C] text-[#FAFAF8]'
                          : 'bg-white border border-[#E4DFD4] text-[#181E29]'
                      }`}
                    >
                      {msg.role === 'assistant' && msg.topic && (
                        <p className="text-xs font-semibold text-[#8B6C32] mb-1">
                          {msg.topic}
                        </p>
                      )}
                      <p>{msg.text}</p>
                      {msg.role === 'assistant' && msg.policyRef && (
                        <p className="text-[11px] text-[#5A6475] mt-2.5 pt-2 border-t border-[#F1EDE4]">
                          Reference: {msg.policyRef}
                        </p>
                      )}
                    </div>

                    {msg.role === 'assistant' && msg.followUps && msg.followUps.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5 max-w-[88%]">
                        {msg.followUps.map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => handleSend(f)}
                            className="text-xs text-[#1D3560] bg-[#F4F2EC] hover:bg-[#E8E4DA] border border-[#E2DDD1] rounded-md px-2.5 py-1 transition-colors text-left"
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="p-4 bg-white border-t border-[#E4DFD4] flex items-center gap-3"
              >
                <label htmlFor="ben-hr-input" className="sr-only">
                  Ask BEN HR a sample HR policy question
                </label>
                <input
                  id="ben-hr-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about annual leave, hybrid work, sick leave, onboarding, or GDPR..."
                  className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#D8D2C5] rounded-md text-[#181E29] placeholder:text-[#718096] focus:border-[#0B162C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#FAFAF8] bg-[#0B162C] hover:bg-[#132445] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Ask BEN HR</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
