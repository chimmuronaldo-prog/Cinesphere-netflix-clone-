import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquarePlus, X } from 'lucide-react';
import { useApp } from '../context/useApp';

export const AskQuestionModal: React.FC = () => {
  const { isAskQuestionOpen, closeAskQuestion, submitSupportQuestion } = useApp();
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Subscription & Billing');
  const [question, setQuestion] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !question.trim()) return;
    await submitSupportQuestion({ email, topic, question });
    setEmail('');
    setQuestion('');
    closeAskQuestion();
  };

  return (
    <AnimatePresence>
      {isAskQuestionOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAskQuestion}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 14 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-[#8500FF]/45 bg-[#100818] p-6 shadow-[0_24px_80px_rgba(133,0,255,0.35)]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#8500FF]/25 text-[#C88BFF]">
                  <MessageSquarePlus className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-white">Ask a Question</h3>
              </div>
              <button
                type="button"
                onClick={closeAskQuestion}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-[#8500FF] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-xs sm:text-sm text-[#A6A0B0]">
              Have a question about CineSphere streaming, plans, or Fan Art Creator Profiles? Our team replies within 2 hours.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#D6D1E0] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#8500FF] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#D6D1E0] mb-1.5">
                  Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#8500FF] focus:outline-none"
                >
                  <option>Subscription &amp; Billing</option>
                  <option>Playback &amp; 4K Streaming</option>
                  <option>Offline Downloads</option>
                  <option>Fan Art Creator Profile</option>
                  <option>Account &amp; Security</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#D6D1E0] mb-1.5">
                  Your Question
                </label>
                <textarea
                  required
                  rows={4}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Describe how we can help..."
                  className="w-full rounded-lg border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#8500FF] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={closeAskQuestion}
                  className="btn-glass-secondary rounded-md px-4 py-2 text-xs font-medium text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-purple-primary rounded-md px-5 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Submit Question
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
