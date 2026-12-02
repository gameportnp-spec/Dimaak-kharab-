import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, ExternalLink, Lock, Scale, Send, Shield } from 'lucide-react';
import { SUPPORT_EMAIL } from '../data/appData';
import { AnimatedCrestLogo, AnimatedGmailIcon } from './AnimatedIcons';

export const AboutAndSupportSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [gmailHover, setGmailHover] = useState(false);

  const [name, setName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [topic, setTopic] = useState('Account & Profile Help');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  const buildGmailUrl = (customSubject?: string, customBody?: string) => {
    const subject = encodeURIComponent(
      customSubject || `[Dimaag Kharab Support] ${topic}`
    );
    const body = encodeURIComponent(
      customBody ||
        `Namaste Dimaag Kharab Team,\n\nName: ${name || 'Player'}\nReply Email: ${
          userEmail || ''
        }\nTopic: ${topic}\n\nMessage:\n${message}`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${SUPPORT_EMAIL}&su=${subject}&body=${body}`;
  };

  const handleSubmitSupport = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = name.trim();
    const trimmedEmail = userEmail.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your name so our support team can address you.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid reply email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setFormError('Please describe your question or issue in at least 10 characters.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="bg-[#F6F8FC]">
      {/* About Section */}
      <section id="about" className="py-10 sm:py-12 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-5 space-y-3.5">
            <div className="flex items-center gap-3">
              <AnimatedCrestLogo size="sm" />
              <span className="text-xs font-semibold text-[#1D4ED8]">About Dimaag Kharab</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1E4B] text-balance">
              Fair Play, Nepali Trivia, and Smooth 2D Arcade Design
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Dimaag Kharab (दिमाग खराब) was crafted as a fast, interactive Nepali Live TV-style
              quiz and 2D arcade hub. Every game mode, coin pack, and withdrawal rule is laid out
              openly inside the app so players always know how scores and payouts work.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.18 }}
              className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-2.5"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center">
                <Shield className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-sm sm:text-base text-[#0B1E4B]">
                Trust Security
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Protected with Trust Firestore rules, App Check verification, and automated
                fair-play validation.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.18 }}
              className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-2.5"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-[#B45309] flex items-center justify-center">
                <Lock className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-sm sm:text-base text-[#0B1E4B]">
                1× Referral Lock
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Fair referral tracking rewards +100 Coins once per ID and a 12% payout share to
                genuine inviters.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.18 }}
              className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-2.5"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Scale className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-sm sm:text-base text-[#0B1E4B]">
                5% Fee Audited
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Clear withdrawal policy from Rs. 30 to Rs. 500 with a consistent 5% platform fee and
                Saturday maintenance window.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gmail Help & Support Section */}
      <section id="support" className="py-10 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left: Official Gmail Support Info */}
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#1D4ED8]">
                  Gmail Help &amp; Support
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1E4B] text-balance">
                  Need Assistance? Reach Us Directly via Gmail
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  For Bonus Topup Txn Reference checks, withdrawal verification, bug reports, or
                  account support, write directly to our official Gmail help desk.
                </p>
              </div>

              <div
                onMouseEnter={() => setGmailHover(true)}
                onMouseLeave={() => setGmailHover(false)}
                className="rounded-2xl bg-[#F6F8FC] border border-slate-200 p-4 sm:p-5 space-y-4"
              >
                <div className="flex items-center gap-4">
                  <AnimatedGmailIcon className="w-12 h-12 shrink-0" open={gmailHover} />
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500">
                      Official Support Gmail ID
                    </div>
                    <a
                      href={`mailto:${SUPPORT_EMAIL}`}
                      className="font-mono text-base sm:text-lg font-bold text-[#0B1E4B] hover:text-[#1D4ED8] transition-colors break-all"
                    >
                      {SUPPORT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildGmailUrl('Dimaag Kharab App Support')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1E4B] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open in Gmail</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Gmail ID Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Working Support Message Composer */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-[#F6F8FC] p-6 sm:p-8">
                {submitted ? (
                  <div className="space-y-5 py-4">
                    <div className="flex items-center gap-3">
                      <AnimatedGmailIcon className="w-11 h-11" open />
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#0B1E4B]">
                          Support Draft Prepared for {SUPPORT_EMAIL}
                        </h3>
                        <p className="text-sm text-slate-600">
                          Click below to launch Gmail with your formatted ticket pre-filled.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white border border-slate-200 p-4 text-sm text-slate-700 space-y-1.5">
                      <div>
                        <span className="font-semibold text-slate-900">To:</span>{' '}
                        <span className="font-mono">{SUPPORT_EMAIL}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900">Topic:</span> {topic}
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900">From:</span> {name} ({userEmail})
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildGmailUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold transition-colors"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send via Gmail Now</span>
                      </a>
                      <a
                        href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
                          `[Dimaag Kharab] ${topic}`
                        )}&body=${encodeURIComponent(message)}`}
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors"
                      >
                        <span>Open Default Mail App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setMessage('');
                        }}
                        className="px-4 py-3 text-xs font-semibold text-slate-600 hover:text-[#0B1E4B]"
                      >
                        Write Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitSupport} noValidate className="space-y-4">
                    <div className="flex items-center justify-between gap-4 pb-1">
                      <h3 className="font-display text-xl font-bold text-[#0B1E4B]">
                        Send a Support Message
                      </h3>
                      <span className="font-mono text-xs text-slate-500">{SUPPORT_EMAIL}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="support-name"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Your Name
                        </label>
                        <input
                          id="support-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g., Sujan Thapa"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="support-email"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Your Email
                        </label>
                        <input
                          id="support-email"
                          type="email"
                          value={userEmail}
                          onChange={(e) => setUserEmail(e.target.value)}
                          placeholder="you@gmail.com"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="support-topic"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Help Topic
                      </label>
                      <select
                        id="support-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      >
                        <option value="Account & Profile Help">Account &amp; Profile Help</option>
                        <option value="Bonus Topup & Txn Reference">Bonus Topup &amp; Txn Reference</option>
                        <option value="Reward Coin Withdrawal">Reward Coin Withdrawal</option>
                        <option value="2D Game or Quiz Bug Report">2D Game or Quiz Bug Report</option>
                        <option value="WhatsApp Gift Voucher Query">WhatsApp Gift Voucher Query</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="support-message"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="support-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Describe your question, Txn Ref, or player ID..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700"
                      >
                        {formError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      <span>Prepare Support Email</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
