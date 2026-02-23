import React, { useState } from "react";
import {
  Truck,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  BrainCircuit,
  MessageSquare,
  Zap,
  BookOpen,
  Sparkles,
} from "lucide-react";

// 1. 为 QAItem 组件定义 TypeScript 类型接口
interface QAItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
  bgClass: string;
}

// Reusable Accordion Component for the Q&A interaction
const QAItem: React.FC<QAItemProps> = ({
  question,
  answer,
  isOpen,
  onClick,
  bgClass,
}) => {
  return (
    <div
      className={`border-4 border-[#1e1e1e] rounded-xl overflow-hidden mb-4 bg-white transition-all ${
        isOpen
          ? "shadow-[4px_4px_0px_0px_#1e1e1e]"
          : "shadow-[2px_2px_0px_0px_#1e1e1e] hover:shadow-[4px_4px_0px_0px_#1e1e1e]"
      }`}
    >
      <button
        onClick={onClick}
        className={`w-full text-left px-5 py-4 font-bold text-lg flex items-center justify-between outline-none ${bgClass}`}
      >
        <span className="text-[#1e1e1e] pr-4">{question}</span>
        {isOpen ? (
          <ChevronUp size={24} className="flex-shrink-0" />
        ) : (
          <ChevronDown size={24} className="flex-shrink-0" />
        )}
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out bg-white ${
          isOpen ? "max-h-48 border-t-4 border-[#1e1e1e]" : "max-h-0"
        }`}
      >
        <div className="p-5 text-[#1e1e1e] font-medium leading-relaxed text-lg">
          <span className="font-black mr-2">Answer:</span> {answer}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  // 2. 为 useState 指定具体的数据类型 <number | null>
  const [clarkOpen, setClarkOpen] = useState<number | null>(null);
  const [ctgvOpen, setCtgvOpen] = useState<number | null>(null);
  const [verdictOpen, setVerdictOpen] = useState<number | null>(null);

  const clarkPoints = [
    {
      q: "What actually dictates learning?",
      a: "Content quality, teaching methods, and learner effort—not the medium itself.",
    },
    {
      q: "Are media functionally equivalent?",
      a: "Yes. The exact same knowledge can be taught via computer, book, or a teacher. Tech just changes delivery cost or speed.",
    },
    {
      q: "What is the bottom line?",
      a: "Stop looking for 'magic' media. Focus on the most efficient and economical instructional design.",
    },
  ];

  const ctgvPoints = [
    {
      q: "What unique value does tech add?",
      a: "It introduces complex, dynamic real-world problems (e.g., Anchored Instruction) that are impossible to simulate with just text.",
    },
    {
      q: "How does it aid cognition?",
      a: "Through instant feedback loops, simulations, and dynamic cognitive scaffolding tailored to the learner.",
    },
    {
      q: "What is the bottom line?",
      a: "Technology acts as a 'cognitive amplifier'. It reshapes environments and enables collaboration beyond physical classroom walls.",
    },
  ];

  const verdictPoints = [
    {
      q: "1. Is tech a magic pill for learning?",
      a: "NO. Just like a shiny new truck won't make bad food taste good, a fancy iPad won't fix a boring lesson. Good teaching ALWAYS comes first.",
    },
    {
      q: "2. So, is tech completely useless?",
      a: "NO WAY! Tech lets you do cool things you can't do with chalk—like simulating a mission to Mars, getting instant feedback, or talking to kids in Japan.",
    },
    {
      q: "3. What is the ultimate formula?",
      a: "Great Teaching + Smart Tech = Real Magic. Use good teaching methods to drive the car, and use tech to explore new places you couldn't reach before!",
    },
  ];

  return (
    <div
      className="min-h-screen font-sans text-[#1e1e1e] pb-16 selection:bg-[#ae8ac8] selection:text-white"
      style={{
        backgroundColor: "#fdf6e9",
        backgroundImage:
          "linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* Header Section */}
      <header className="pt-16 pb-12 px-4 text-center">
        <div className="max-w-4xl mx-auto bg-[#ae8ac8] border-4 border-[#1e1e1e] shadow-[8px_8px_0px_0px_#1e1e1e] rounded-3xl p-8 relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-4 left-4 flex gap-2">
            <div className="w-4 h-4 rounded-full border-4 border-[#1e1e1e] bg-[#dfa8a5]"></div>
            <div className="w-4 h-4 rounded-full border-4 border-[#1e1e1e] bg-white"></div>
          </div>

          <h1
            className="text-4xl md:text-6xl font-black mt-6 mb-4 uppercase tracking-tight text-white"
            style={{
              textShadow:
                "3px 3px 0 #1e1e1e, -1px -1px 0 #1e1e1e, 1px -1px 0 #1e1e1e, -1px 1px 0 #1e1e1e, 1px 1px 0 #1e1e1e",
            }}
          >
            So... Is Technology Useless?
          </h1>
          <p className="text-xl md:text-2xl font-bold bg-white inline-block px-4 py-2 border-4 border-[#1e1e1e] shadow-[4px_4px_0px_0px_#1e1e1e] rounded-xl transform -rotate-1">
            Delivery Truck vs. Innovation Engine
          </p>
        </div>
      </header>

      {/* Main Debate Section */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 relative">
        {/* VS Badge */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 hidden md:flex items-center justify-center bg-white border-4 border-[#1e1e1e] shadow-[4px_4px_0px_0px_#1e1e1e] rounded-full w-24 h-24 transform hover:rotate-12 transition-transform duration-300">
          <span className="text-3xl font-black text-[#1e1e1e]">VS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative z-20">
          {/* Left Side: Clark (Dusty Pink Theme) */}
          <div className="bg-[#dfa8a5] border-4 border-[#1e1e1e] shadow-[8px_8px_0px_0px_#1e1e1e] rounded-3xl overflow-hidden flex flex-col">
            <div className="p-8 border-b-4 border-[#1e1e1e] bg-white flex items-center justify-between">
              <h2 className="text-3xl font-black uppercase">Clark Says</h2>
              <div className="bg-[#dfa8a5] p-3 rounded-xl border-4 border-[#1e1e1e]">
                <Truck size={32} strokeWidth={2.5} />
              </div>
            </div>

            <div className="p-8 flex-grow">
              <div className="bg-white border-4 border-[#1e1e1e] shadow-[4px_4px_0px_0px_#1e1e1e] rounded-xl p-6 mb-8 transform -rotate-1">
                <p className="text-xl font-bold italic">
                  "Media are delivery trucks, not magic learning engines."
                </p>
              </div>

              <h3 className="text-xl font-black mb-6 uppercase flex items-center gap-2">
                <BookOpen size={24} />
                Click to explore:
              </h3>

              <div className="space-y-4">
                {clarkPoints.map((item, idx) => (
                  <QAItem
                    key={idx}
                    question={item.q}
                    answer={item.a}
                    isOpen={clarkOpen === idx}
                    onClick={() => setClarkOpen(clarkOpen === idx ? null : idx)}
                    bgClass="bg-[#f5c6c4] hover:bg-[#eeb1af]"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Mobile VS Badge */}
          <div className="md:hidden flex items-center justify-center py-2">
            <div className="bg-white border-4 border-[#1e1e1e] shadow-[4px_4px_0px_0px_#1e1e1e] px-6 py-2 rounded-full font-black text-2xl">
              VS
            </div>
          </div>

          {/* Right Side: CTGV (Muted Purple Theme) */}
          <div className="bg-[#ae8ac8] border-4 border-[#1e1e1e] shadow-[8px_8px_0px_0px_#1e1e1e] rounded-3xl overflow-hidden flex flex-col">
            <div className="p-8 border-b-4 border-[#1e1e1e] bg-white flex items-center justify-between">
              <h2 className="text-3xl font-black uppercase">CTGV Adds</h2>
              <div className="bg-[#ae8ac8] p-3 rounded-xl border-4 border-[#1e1e1e]">
                <Lightbulb size={32} strokeWidth={2.5} />
              </div>
            </div>

            <div className="p-8 flex-grow">
              <div className="bg-white border-4 border-[#1e1e1e] shadow-[4px_4px_0px_0px_#1e1e1e] rounded-xl p-6 mb-8 transform rotate-1">
                <p className="text-xl font-bold italic">
                  "Technology creates NEW possibilities that didn't exist
                  before."
                </p>
              </div>

              <h3
                className="text-xl font-black mb-6 uppercase flex items-center gap-2 text-white"
                style={{ textShadow: "2px 2px 0 #1e1e1e" }}
              >
                <Zap size={24} className="text-white" />
                Click to explore:
              </h3>

              <div className="space-y-4">
                {ctgvPoints.map((item, idx) => (
                  <QAItem
                    key={idx}
                    question={item.q}
                    answer={item.a}
                    isOpen={ctgvOpen === idx}
                    onClick={() => setCtgvOpen(ctgvOpen === idx ? null : idx)}
                    bgClass="bg-[#cbaee0] hover:bg-[#bfa0d6]"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Synthesis Section (Neo-brutalist Yellow) */}
        <div className="mt-16 bg-[#ffde59] border-4 border-[#1e1e1e] shadow-[8px_8px_0px_0px_#1e1e1e] rounded-3xl p-8 max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8 border-b-4 border-[#1e1e1e] pb-6">
            <div className="bg-white p-3 rounded-xl border-4 border-[#1e1e1e] transform -rotate-3">
              <Sparkles
                size={36}
                strokeWidth={2.5}
                className="text-[#1e1e1e]"
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-black uppercase">
              The Final Verdict
            </h2>
          </div>

          <div className="space-y-4">
            {verdictPoints.map((item, idx) => (
              <QAItem
                key={`verdict-${idx}`}
                question={item.q}
                answer={item.a}
                isOpen={verdictOpen === idx}
                onClick={() => setVerdictOpen(verdictOpen === idx ? null : idx)}
                // Alternate background colors for the final interactive buttons
                bgClass={
                  idx === 0
                    ? "bg-[#dfa8a5] hover:bg-[#d69693]"
                    : idx === 1
                    ? "bg-[#ae8ac8] hover:bg-[#9f77bc]"
                    : "bg-white hover:bg-gray-100"
                }
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
