import React, { useState } from 'react';
import { 
  GraduationCap, 
  CheckCircle2, 
  Play, 
  ArrowRight, 
  Award, 
  Sparkles, 
  BookOpen, 
  Zap 
} from 'lucide-react';
import { useWeb3 } from '../../../context/Web3Context';
import { useLanguage } from '../../../context/LanguageContext';

export function LearnEthPanel({ onOpenSampleCode }) {
  const { triggerCelebration, addNotification } = useWeb3();
  const { lang } = useLanguage();

  const [activeLessonId, setActiveLessonId] = useState(1);
  const [completedLessons, setCompletedLessons] = useState([1]);
  const [quizAnswer, setQuizAnswer] = useState(null);

  const lessons = [
    {
      id: 1,
      title: '1. Basics of Solidity 0.8',
      desc: 'Learn state variables, functions, visibility specifiers, and basic math in EVM.',
      quiz: 'Which visibility specifier is most gas-efficient for functions only called externally?',
      options: ['public', 'external', 'internal', 'private'],
      correct: 1
    },
    {
      id: 2,
      title: '2. Reentrancy Guard Protection',
      desc: 'Master the Checks-Effects-Interactions pattern and OpenZeppelin ReentrancyGuard.',
      quiz: 'When should state variables be updated relative to external ether transfers?',
      options: ['After transfer', 'Before external call (Checks-Effects)', 'Inside payable callback', 'Never'],
      correct: 1
    },
    {
      id: 3,
      title: '3. Gas Optimization Hacks',
      desc: 'Learn custom errors, packing storage slots, immutable variables, and unchecked blocks.',
      quiz: 'Why are Custom Errors cheaper in gas than require("string message")?',
      options: ['They use 4-byte selectors instead of storing long strings in bytecode', 'They disable EVM checks', 'They bypass memory allocation', 'None'],
      correct: 0
    }
  ];

  const currentLesson = lessons.find(l => l.id === activeLessonId) || lessons[0];

  const handleVerifyQuiz = () => {
    if (quizAnswer === currentLesson.correct) {
      triggerCelebration();
      if (!completedLessons.includes(currentLesson.id)) {
        setCompletedLessons([...completedLessons, currentLesson.id]);
      }
      addNotification({
        title: 'Quiz Passed! 🎉',
        message: `Completed "${currentLesson.title}" successfully!`,
        type: 'success'
      });
    } else {
      addNotification({
        title: 'Incorrect Answer',
        message: 'Review the question and try again.',
        type: 'error'
      });
    }
  };

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center justify-between">
        <span>LEARNETH TUTORIAL ENGINE</span>
        <span className="text-[10px] text-cyber-cyan font-mono">apps/learneth</span>
      </div>

      {/* Progress Bar */}
      <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-300 font-bold flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4 text-cyber-cyan" />
            <span>Learning Track Progress</span>
          </span>
          <span className="font-mono text-emerald-400 font-bold">{Math.round((completedLessons.length / lessons.length) * 100)}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyber-cyan to-cyber-purple rounded-full transition-all duration-300"
            style={{ width: `${(completedLessons.length / lessons.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Lessons Selector */}
      <div className="space-y-1.5">
        {lessons.map((l) => (
          <div
            key={l.id}
            onClick={() => {
              setActiveLessonId(l.id);
              setQuizAnswer(null);
            }}
            className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-colors ${
              activeLessonId === l.id
                ? 'bg-cyber-cyan/15 border-cyber-cyan text-white shadow-md'
                : 'bg-white/[0.02] border-white/[0.06] text-gray-400 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-2">
              {completedLessons.includes(l.id) ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <div className="w-4 h-4 rounded-full border border-gray-500 text-[10px] flex items-center justify-center">
                  {l.id}
                </div>
              )}
              <span className="font-bold text-xs">{l.title}</span>
            </div>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        ))}
      </div>

      {/* Current Lesson Interactive Quiz Box */}
      <div className="p-4 rounded-2xl glass-card border border-white/[0.08] space-y-3">
        <h4 className="font-bold text-sm text-white">{currentLesson.title}</h4>
        <p className="text-xs text-gray-300 leading-relaxed">{currentLesson.desc}</p>

        <div className="pt-2 border-t border-white/[0.06] space-y-2">
          <div className="font-bold text-xs text-cyber-cyan">Quiz Question:</div>
          <p className="text-xs text-gray-200">{currentLesson.quiz}</p>

          <div className="space-y-1.5 pt-1">
            {currentLesson.options.map((opt, idx) => (
              <label
                key={idx}
                className={`flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                  quizAnswer === idx
                    ? 'bg-cyber-cyan/20 border-cyber-cyan text-white font-bold'
                    : 'bg-white/[0.02] border-white/[0.04] text-gray-300 hover:bg-white/[0.04]'
                }`}
              >
                <input
                  type="radio"
                  name="learneth-quiz"
                  checked={quizAnswer === idx}
                  onChange={() => setQuizAnswer(idx)}
                  className="accent-cyber-cyan"
                />
                <span className="text-xs">{opt}</span>
              </label>
            ))}
          </div>

          <button
            onClick={handleVerifyQuiz}
            disabled={quizAnswer === null}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-purple text-black font-bold text-xs mt-2 hover:opacity-95 shadow-lg shadow-cyber-cyan/20"
          >
            Verify Quiz Answer 🚀
          </button>
        </div>
      </div>
    </div>
  );
}
