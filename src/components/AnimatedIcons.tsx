import React, { useState } from 'react';
import { motion } from 'motion/react';
import type { GameModeItem } from '../data/appData';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  fallbackClassName?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Dimaag Kharab',
  fallbackClassName = '',
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1E4B] to-[#1D4ED8] text-white p-4 text-center ${fallbackClassName}`}
        role="img"
        aria-label={alt || fallbackTitle}
      >
        <svg className="w-10 h-10 mb-2 text-[#F59E0B]" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2.5" />
          <path d="M18 20c0-3.3 2.7-6 6-6s6 2.7 6 6c0 2.6-1.7 4.4-3.8 5.4-1.2.6-2.2 1.4-2.2 2.8v1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="24" cy="34" r="1.8" fill="currentColor" />
        </svg>
        <span className="text-xs font-semibold tracking-tight">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};

export const AnimatedCrestLogo: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const dims =
    size === 'sm' ? 'w-11 h-11' : size === 'lg' ? 'w-28 h-28 sm:w-32 sm:h-32' : 'w-16 h-16';

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center shrink-0 ${dims}`}
      whileHover={{ scale: 1.06, rotate: -2 }}
      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
    >
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <g className="origin-center animate-cel-spin" style={{ transformOrigin: '60px 60px' }}>
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2"
            strokeDasharray="6 8"
            opacity="0.65"
          />
        </g>
      </svg>
      <SafeImage
        src="/images/logo.png"
        alt="Dimaag Kharab official logo"
        fallbackTitle="DK"
        className="relative z-10 w-[86%] h-[86%] object-contain drop-shadow-[0_6px_14px_rgba(11,30,75,0.28)]"
      />
    </motion.div>
  );
};

export const AnimatedWhatsAppIcon: React.FC<{ className?: string; active?: boolean }> = ({
  className = 'w-7 h-7',
  active = true,
}) => {
  return (
    <motion.div
      className={`relative inline-flex items-center justify-center ${className}`}
      whileHover={{ scale: 1.12, rotate: [0, -8, 8, 0] }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {active && (
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-[#25D366]/60 pointer-events-none"
          initial={{ scale: 0.9, opacity: 0.7 }}
          animate={{ scale: 1.45, opacity: 0 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
      <svg viewBox="0 0 48 48" className="w-full h-full relative z-10" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="#25D366" />
        <path
          d="M24 10.5c-7.45 0-13.5 6.05-13.5 13.5 0 2.38.62 4.71 1.8 6.76L10.5 37.5l6.94-1.82A13.45 13.45 0 0 0 24 37.5c7.45 0 13.5-6.05 13.5-13.5S31.45 10.5 24 10.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M24 13c-6.07 0-11 4.93-11 11 0 2.04.56 4.04 1.62 5.77l.25.41-1.07 3.91 4.01-1.05.39.23A10.94 10.94 0 0 0 24 35c6.07 0 11-4.93 11-11s-4.93-11-11-11Z"
          fill="#25D366"
        />
        <motion.path
          d="M19.8 18.4c-.32-.71-.66-.72-.96-.73h-.82c-.28 0-.74.11-1.13.53-.39.42-1.48 1.45-1.48 3.53s1.51 4.1 1.72 4.38c.21.28 2.93 4.69 7.23 6.39 3.57 1.41 4.3 1.13 5.08 1.06.78-.07 2.51-1.02 2.86-2.01.35-.99.35-1.84.25-2.01-.1-.17-.39-.28-.82-.49-.43-.21-2.51-1.24-2.9-1.38-.39-.14-.67-.21-.95.21-.28.42-1.1 1.38-1.34 1.66-.25.28-.49.32-.92.11-.43-.21-1.8-.66-3.43-2.12-1.27-1.13-2.12-2.53-2.37-2.96-.25-.42-.03-.65.18-.86.19-.19.43-.49.64-.74.21-.25.28-.42.42-.71.14-.28.07-.53-.03-.74-.11-.21-.92-2.29-1.29-3.13Z"
          fill="#FFFFFF"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '24px 24px' }}
        />
      </svg>
    </motion.div>
  );
};

export const AnimatedGmailIcon: React.FC<{ className?: string; open?: boolean }> = ({
  className = 'w-8 h-8',
  open = false,
}) => {
  return (
    <motion.svg
      viewBox="0 0 48 48"
      className={className}
      initial={false}
      whileHover={{ y: -2, scale: 1.06 }}
      transition={{ duration: 0.2 }}
      aria-hidden="true"
    >
      <rect x="4" y="10" width="40" height="28" rx="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
      <motion.g
        animate={open ? { y: -4 } : { y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <path d="M10 15h28v16H10z" fill="#F8FAFC" />
        <path d="M15 20h18M15 24h12" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      </motion.g>
      <path d="M6 13.5 24 27 42 13.5" fill="none" stroke="#EA4335" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 14v21c0 1.6 1.4 3 3 3h4V22L6 14Z" fill="#4285F4" />
      <path d="M42 14v21c0 1.6-1.4 3-3 3h-4V22l7-8Z" fill="#34A853" />
      <path d="M35 22v16h4c1.6 0 3-1.4 3-3V14l-7 8Z" fill="#FBBC05" opacity="0.25" />
    </motion.svg>
  );
};

export const AnimatedDownloadIcon: React.FC<{
  className?: string;
  downloading?: boolean;
  done?: boolean;
}> = ({ className = 'w-6 h-6', downloading = false, done = false }) => {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <path
        d="M6 21v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {done ? (
        <motion.path
          d="M10.5 14.5 14.5 18.5 22 10.5"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.35 }}
        />
      ) : (
        <motion.g
          animate={
            downloading
              ? { y: [0, 4, 0] }
              : { y: [0, 2, 0] }
          }
          transition={{
            duration: downloading ? 0.55 : 1.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <path
            d="M16 5v14m0 0-5.5-5.5M16 19l5.5-5.5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.g>
      )}
    </svg>
  );
};

export const AnimatedGameIcon: React.FC<{
  type: GameModeItem['iconType'];
  className?: string;
}> = ({ type, className = 'w-8 h-8' }) => {
  switch (type) {
    case 'wheel':
      return (
        <motion.svg
          viewBox="0 0 40 40"
          className={className}
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <circle cx="20" cy="20" r="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <path d="M20 4v32M4 20h32M8.7 8.7l22.6 22.6M31.3 8.7 8.7 31.3" stroke="#D97706" strokeWidth="1.8" />
          <circle cx="20" cy="20" r="5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2" />
          <polygon points="20,2 17,7 23,7" fill="#DC2626" />
        </motion.svg>
      );

    case 'slots':
      return (
        <motion.svg viewBox="0 0 40 40" className={className} whileHover={{ y: -2 }}>
          <rect x="4" y="9" width="32" height="22" rx="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
          <rect x="8" y="14" width="7" height="12" rx="2" fill="#FFFFFF" stroke="#FCA5A5" strokeWidth="1.5" />
          <rect x="16.5" y="14" width="7" height="12" rx="2" fill="#FFFFFF" stroke="#FCA5A5" strokeWidth="1.5" />
          <rect x="25" y="14" width="7" height="12" rx="2" fill="#FFFFFF" stroke="#FCA5A5" strokeWidth="1.5" />
          <motion.text
            x="11.5"
            y="22.5"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="800"
            fill="#DC2626"
            animate={{ y: [22.5, 21, 22.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            7
          </motion.text>
          <motion.text
            x="20"
            y="22.5"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="800"
            fill="#DC2626"
            animate={{ y: [22.5, 24, 22.5] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.15 }}
          >
            7
          </motion.text>
          <motion.text
            x="28.5"
            y="22.5"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="800"
            fill="#DC2626"
            animate={{ y: [22.5, 21, 22.5] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
          >
            7
          </motion.text>
        </motion.svg>
      );

    case 'arrow':
      return (
        <motion.svg viewBox="0 0 40 40" className={className} whileHover={{ scale: 1.08 }}>
          <circle cx="24" cy="20" r="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
          <circle cx="24" cy="20" r="7" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
          <circle cx="24" cy="20" r="3" fill="#F59E0B" />
          <motion.g
            animate={{ x: [-4, 2, -4] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <line x1="4" y1="20" x2="21" y2="20" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round" />
            <polygon points="23,20 18,17.5 18,22.5" fill="#1E3A8A" />
          </motion.g>
        </motion.svg>
      );

    case 'plane':
      return (
        <motion.svg viewBox="0 0 40 40" className={className}>
          <path d="M5 31 L16 21 L24 25 L35 12" fill="none" stroke="#BAE6FD" strokeWidth="2" strokeLinecap="round" />
          <motion.path
            d="M11 23 L32 10 L23 28 L19 22 Z"
            fill="#0284C7"
            stroke="#0369A1"
            strokeWidth="1.5"
            strokeLinejoin="round"
            animate={{ x: [-1.5, 2, -1.5], y: [1.5, -2, 1.5] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.svg>
      );

    case 'plinko':
      return (
        <motion.svg viewBox="0 0 40 40" className={className}>
          <circle cx="20" cy="10" r="2" fill="#7C3AED" />
          <circle cx="15" cy="17" r="2" fill="#7C3AED" />
          <circle cx="25" cy="17" r="2" fill="#7C3AED" />
          <circle cx="11" cy="24" r="2" fill="#7C3AED" />
          <circle cx="20" cy="24" r="2" fill="#7C3AED" />
          <circle cx="29" cy="24" r="2" fill="#7C3AED" />
          <motion.circle
            cx="20"
            cy="7"
            r="3.2"
            fill="#F59E0B"
            stroke="#B45309"
            strokeWidth="1.2"
            animate={{ cy: [7, 14, 21, 31], cx: [20, 22, 17, 20] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <rect x="8" y="31" width="24" height="5" rx="2" fill="#DDD6FE" />
        </motion.svg>
      );

    case 'quiz':
      return (
        <motion.svg viewBox="0 0 40 40" className={className} whileHover={{ scale: 1.08 }}>
          <path
            d="M20 5c-6.6 0-12 5-12 11.2 0 4 2.1 7.4 5.3 9.4.8.5 1.2 1.3 1.2 2.2V30h11v-2.2c0-.9.4-1.7 1.2-2.2 3.2-2 5.3-5.4 5.3-9.4C32 10 26.6 5 20 5Z"
            fill="#FEF3C7"
            stroke="#1D4ED8"
            strokeWidth="2.2"
          />
          <motion.path
            d="M21 10 15.5 19h5l-1.5 7 6.5-9.5h-5L21 10Z"
            fill="#F59E0B"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            style={{ transformOrigin: '20px 18px' }}
          />
          <rect x="15.5" y="32" width="9" height="3" rx="1.5" fill="#1D4ED8" />
        </motion.svg>
      );

    case 'squad':
      return (
        <motion.svg viewBox="0 0 40 40" className={className} whileHover={{ scale: 1.06 }}>
          <circle cx="11" cy="14" r="4.5" fill="none" stroke="#DB2777" strokeWidth="2.2" />
          <polygon points="20,9.5 25,18.5 15,18.5" fill="none" stroke="#DB2777" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="26" y="10" width="8" height="8" rx="1" fill="none" stroke="#DB2777" strokeWidth="2.2" />
          <motion.circle
            cx="20"
            cy="29"
            r="4.5"
            fill="#0D9488"
            animate={{ x: [-4, 4, -4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.svg>
      );

    case 'word':
      return (
        <motion.svg viewBox="0 0 40 40" className={className} whileHover={{ scale: 1.06 }}>
          <rect x="6" y="6" width="28" height="28" rx="5" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <path d="M15.3 6v28M24.6 6v28M6 15.3h28M6 24.6h28" stroke="#A7F3D0" strokeWidth="1.5" />
          <motion.line
            x1="10"
            y1="10"
            x2="29"
            y2="29"
            stroke="#F59E0B"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.8"
            animate={{ pathLength: [0.3, 1, 0.3] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
        </motion.svg>
      );

    case 'spotter':
      return (
        <motion.svg viewBox="0 0 40 40" className={className}>
          <rect x="6" y="8" width="12" height="22" rx="3" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="1.8" />
          <rect x="22" y="8" width="12" height="22" rx="3" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="1.8" />
          <motion.g
            animate={{ x: [-2, 3, -2], y: [-2, 2, -2] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="25" cy="19" r="6" fill="#FFFFFF" fillOpacity="0.5" stroke="#F59E0B" strokeWidth="2.4" />
            <line x1="29.5" y1="23.5" x2="35" y2="29" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" />
          </motion.g>
        </motion.svg>
      );

    case 'target':
      return (
        <motion.svg viewBox="0 0 40 40" className={className} whileHover={{ rotate: 6 }}>
          <rect x="7" y="8" width="12" height="14" rx="3" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
          <rect x="21" y="18" width="12" height="14" rx="3" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
          <motion.polygon
            points="13,11 14.5,14 17.5,14.5 15.2,16.5 15.8,19.5 13,18 10.2,19.5 10.8,16.5 8.5,14.5 11.5,14"
            fill="#F59E0B"
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ transformOrigin: '13px 15px' }}
          />
          <polygon points="27,21 30.5,25 27,29 23.5,25" fill="#EC4899" />
        </motion.svg>
      );

    case 'bricks':
      return (
        <motion.svg viewBox="0 0 40 40" className={className}>
          <rect x="6" y="7" width="8" height="4.5" rx="1" fill="#0284C7" />
          <rect x="16" y="7" width="8" height="4.5" rx="1" fill="#F59E0B" />
          <rect x="26" y="7" width="8" height="4.5" rx="1" fill="#0284C7" />
          <rect x="11" y="13.5" width="8" height="4.5" rx="1" fill="#10B981" />
          <rect x="21" y="13.5" width="8" height="4.5" rx="1" fill="#10B981" />
          <motion.circle
            cx="20"
            cy="24"
            r="2.8"
            fill="#0F172A"
            animate={{ cy: [28, 20, 28], cx: [15, 24, 15] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <rect x="12" y="31" width="16" height="4" rx="2" fill="#0284C7" />
        </motion.svg>
      );

    case 'tile':
      return (
        <motion.svg viewBox="0 0 40 40" className={className} whileHover={{ y: -2 }}>
          <rect x="7" y="10" width="12" height="12" rx="3" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
          <rect x="14" y="15" width="12" height="12" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <motion.rect
            x="21"
            y="10"
            width="12"
            height="12"
            rx="3"
            fill="#DBEAFE"
            stroke="#2563EB"
            strokeWidth="2"
            animate={{ y: [10, 7.5, 10] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.svg>
      );

    case 'library':
    default:
      return (
        <motion.svg viewBox="0 0 40 40" className={className} whileHover={{ scale: 1.07 }}>
          <rect x="7" y="8" width="12" height="24" rx="3" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
          <rect x="21" y="8" width="12" height="24" rx="3" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
          <motion.path
            d="M11 15h4M11 20h4M25 15h4M25 20h4"
            stroke="#1D4ED8"
            strokeWidth="2"
            strokeLinecap="round"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </motion.svg>
      );
  }
};
