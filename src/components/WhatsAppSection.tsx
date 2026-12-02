import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Gamepad2,
  Gift,
  QrCode,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  WHATSAPP_BENEFITS,
  WHATSAPP_CHANNEL_URL,
  WHATSAPP_QR_IMAGE,
} from '../data/appData';
import { AnimatedWhatsAppIcon, SafeImage } from './AnimatedIcons';

export const WhatsAppSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrDownloaded, setQrDownloaded] = useState(false);

  const benefitIcons = [
    <Smartphone key="app" className="w-5 h-5 text-[#15803D]" />,
    <Gamepad2 key="game" className="w-5 h-5 text-[#1D4ED8]" />,
    <Gift key="gift" className="w-5 h-5 text-[#B45309]" />,
    <Sparkles key="feat" className="w-5 h-5 text-[#0B1E4B]" />,
  ];

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_CHANNEL_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleDownloadQr = async () => {
    try {
      const response = await fetch(WHATSAPP_QR_IMAGE);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Dimaag-Kharab-WhatsApp-Channel-QR.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
      setQrDownloaded(true);
      window.setTimeout(() => setQrDownloaded(false), 2400);
    } catch {
      const link = document.createElement('a');
      link.href = WHATSAPP_QR_IMAGE;
      link.download = 'Dimaag-Kharab-WhatsApp-Channel-QR.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <section id="whatsapp" className="py-10 sm:py-12 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-br from-[#ECFDF5] via-[#F0FDF4] to-[#E6F9EE] border border-emerald-200/90 p-5 sm:p-7 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: WhatsApp Channel Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <AnimatedWhatsAppIcon className="w-11 h-11 shrink-0" active />
                <div>
                  <div className="text-xs font-semibold text-emerald-800">
                    Official Community Channel
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#064E3B] tracking-tight">
                    Join Dimaag Kharab WhatsApp Channel
                  </h2>
                </div>
              </div>

              <p className="text-sm sm:text-base text-emerald-950/80 leading-relaxed max-w-2xl">
                Stay synced with weekly Saturday upgrades, live quiz schedules, new 2D game drops,
                and free gift vouchers shared directly in the official Dimaag Kharab WhatsApp
                Channel.
              </p>

              {/* 4 Benefits directly from App Screenshot 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WHATSAPP_BENEFITS.map((benefit, idx) => (
                  <motion.div
                    key={benefit.title}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.18 }}
                    className="bg-white rounded-xl border border-emerald-200/80 p-3.5 flex items-start gap-2.5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/70 flex items-center justify-center shrink-0">
                      {benefitIcons[idx]}
                    </div>
                    <div>
                      <div className="font-semibold text-xs sm:text-sm text-[#0B1E4B]">
                        {benefit.title}
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        {benefit.detail}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Join Card with Direct WhatsApp Link & On-Demand QR Code */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-emerald-200 p-5 space-y-4 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-medium text-slate-500">Channel Benefits</div>
                    <div className="font-display text-lg font-bold text-[#0B1E4B]">
                      Instant Alerts &amp; Bonus Drops
                    </div>
                  </div>
                  <AnimatedWhatsAppIcon className="w-9 h-9 shrink-0" active={false} />
                </div>

                <ul className="space-y-2.5 text-sm text-slate-700 border-y border-slate-100 py-4">
                  <li className="flex items-center justify-between">
                    <span>Saturday Upgrade Alerts</span>
                    <span className="font-mono text-xs font-semibold text-emerald-700">
                      10 AM – 5 PM
                    </span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Voucher &amp; Bonus Code Drops</span>
                    <span className="font-mono text-xs font-semibold text-emerald-700">Weekly</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>APK &amp; Quiz Library Releases</span>
                    <span className="font-mono text-xs font-semibold text-emerald-700">
                      Instant
                    </span>
                  </li>
                </ul>

                <div className="space-y-3">
                  <a
                    href={WHATSAPP_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-base transition-colors shadow-md shadow-emerald-500/20"
                  >
                    <AnimatedWhatsAppIcon className="w-6 h-6" active={false} />
                    <span>Join WhatsApp Channel Now</span>
                    <ExternalLink className="w-4 h-4 opacity-90" />
                  </a>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setQrModalOpen(true)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <QrCode className="w-4 h-4 text-emerald-700" />
                      <span>View QR Code</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyInvite}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>Link Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* On-Demand WhatsApp QR Code Modal (only rendered when user clicks View QR Code) */}
      <AnimatePresence>
        {qrModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#07112B]/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setQrModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <AnimatedWhatsAppIcon className="w-10 h-10 shrink-0" active={false} />
                  <div>
                    <div className="text-xs font-semibold text-emerald-700">
                      Official WhatsApp Channel QR
                    </div>
                    <h3 className="font-display text-lg font-extrabold text-[#0B1E4B]">
                      Dimaag Kharab Official
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setQrModalOpen(false)}
                  aria-label="Close WhatsApp QR code"
                  className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 inline-flex items-center justify-center text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded-2xl bg-[#F6F8FC] border border-slate-200 p-4 flex items-center justify-center">
                <SafeImage
                  src={WHATSAPP_QR_IMAGE}
                  alt="Dimaag Kharab Official WhatsApp Channel QR Code"
                  fallbackTitle="WhatsApp Channel QR"
                  className="w-full max-w-[280px] h-auto rounded-xl object-contain"
                />
              </div>

              <p className="text-xs text-slate-600 text-center leading-relaxed">
                Scan this QR code with WhatsApp camera or download the QR image to save and share
                with friends.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleDownloadQr}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0B1E4B] hover:bg-[#1D4ED8] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  {qrDownloaded ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-300" />
                      <span>QR Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Download QR Image</span>
                    </>
                  )}
                </button>

                <a
                  href={WHATSAPP_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open Channel</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
