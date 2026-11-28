'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function WalkingCat({
  name = 'SKILL',
  bodyColor = '#FFB7C5',
  accentColor = '#E58A9F',
  lightColor = '#FFF5F7',
  stepSpeed = 0.45, // makin kecil makin cepat melangkah
  onClick,
}) {
  const [blink, setBlink] = useState(false)
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 })
  const catRef = useRef(null)

  // Kedip mata alami
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true)
      setTimeout(() => setBlink(false), 130)
    }, 2800 + Math.random() * 2000)
    return () => clearInterval(blinkInterval)
  }, [])

  // Mata mengikuti kursor di layar desktop
  useEffect(() => {
    const isTouch = typeof window !== 'undefined' && 'ontouchstart' in window
    if (isTouch) return

    const handleMove = (e) => {
      if (!catRef.current) return
      const rect = catRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      setEyeOffset({
        x: Math.max(-2.2, Math.min(2.2, (e.clientX - cx) / 35)),
        y: Math.max(-1.6, Math.min(1.6, (e.clientY - cy) / 35)),
      })
    }

    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <div
      ref={catRef}
      onClick={onClick}
      className="relative inline-flex flex-col items-center cursor-pointer select-none"
    >
      {/* Badan & kaki beranimasi langkah */}
      <motion.div
        animate={{ y: [0, -4.5, 0, -4.5, 0] }}
        transition={{
          duration: stepSpeed * 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <svg width="140" height="115" viewBox="0 0 160 130">
          {/* Ekor bergoyang santai */}
          <motion.path
            d="M 128 66 Q 152 54 146 34 Q 142 20 133 25"
            stroke={accentColor}
            strokeWidth="6.5"
            fill="none"
            strokeLinecap="round"
            animate={{ rotate: [-12, 16, -12] }}
            transition={{
              duration: stepSpeed * 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '128px 66px' }}
          />

          {/* Kaki belakang kanan (fase A: ayun maju-mundur) */}
          <motion.g
            animate={{ rotate: [-26, 26, -26] }}
            transition={{
              duration: stepSpeed * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '106px 82px' }}
          >
            <rect x="100" y="80" width="12" height="25" rx="6" fill={accentColor} opacity="0.75" />
          </motion.g>

          {/* Kaki depan kanan (fase B: berlawanan dengan kaki depan kiri) */}
          <motion.g
            animate={{ rotate: [26, -26, 26] }}
            transition={{
              duration: stepSpeed * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '58px 82px' }}
          >
            <rect x="52" y="80" width="12" height="25" rx="6" fill={accentColor} opacity="0.75" />
          </motion.g>

          {/* Badan kucing */}
          <rect
            x="40"
            y="46"
            width="90"
            height="45"
            rx="22.5"
            fill={bodyColor}
            stroke={accentColor}
            strokeWidth="2.5"
          />
          <rect x="56" y="54" width="58" height="26" rx="13" fill={lightColor} opacity="0.85" />

          {/* Label pada badan */}
          <text
            x="86"
            y="71"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="800"
            fill="#2C2C2C"
            fontFamily="sans-serif"
          >
            {name}
          </text>

          {/* Kaki belakang kiri (fase B: melangkah bergantian) */}
          <motion.g
            animate={{ rotate: [26, -26, 26] }}
            transition={{
              duration: stepSpeed * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '96px 82px' }}
          >
            <rect
              x="90"
              y="80"
              width="13"
              height="26"
              rx="6.5"
              fill={bodyColor}
              stroke={accentColor}
              strokeWidth="2"
            />
            <circle cx="96.5" cy="103" r="2.5" fill={accentColor} />
          </motion.g>

          {/* Kaki depan kiri (fase A: melangkah bergantian) */}
          <motion.g
            animate={{ rotate: [-26, 26, -26] }}
            transition={{
              duration: stepSpeed * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '68px 82px' }}
          >
            <rect
              x="62"
              y="80"
              width="13"
              height="26"
              rx="6.5"
              fill={bodyColor}
              stroke={accentColor}
              strokeWidth="2"
            />
            <circle cx="68.5" cy="103" r="2.5" fill={accentColor} />
          </motion.g>

          {/* Kepala kucing */}
          <circle
            cx="42"
            cy="48"
            r="26"
            fill={bodyColor}
            stroke={accentColor}
            strokeWidth="2.5"
          />

          {/* Telinga kiri & kanan */}
          <path
            d="M 22 34 L 16 12 L 34 26 Z"
            fill={bodyColor}
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M 23 31 L 18 16 L 32 25 Z" fill="#FF9AA2" opacity="0.7" />

          <path
            d="M 50 26 L 64 12 L 58 34 Z"
            fill={bodyColor}
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M 52 25 L 62 16 L 57 31 Z" fill="#FF9AA2" opacity="0.7" />

          {/* Mata */}
          {!blink ? (
            <>
              <g transform="translate(31, 46)">
                <circle cx="0" cy="0" r="4.8" fill="#FFFFFF" />
                <circle cx={eyeOffset.x} cy={eyeOffset.y} r="2.2" fill="#2C2C2C" />
                <circle cx={eyeOffset.x + 0.8} cy={eyeOffset.y - 0.8} r="0.8" fill="#FFFFFF" />
              </g>
              <g transform="translate(49, 46)">
                <circle cx="0" cy="0" r="4.8" fill="#FFFFFF" />
                <circle cx={eyeOffset.x} cy={eyeOffset.y} r="2.2" fill="#2C2C2C" />
                <circle cx={eyeOffset.x + 0.8} cy={eyeOffset.y - 0.8} r="0.8" fill="#FFFFFF" />
              </g>
            </>
          ) : (
            <>
              <path d="M 26.5 46 Q 31 49.5 35.5 46" stroke="#2C2C2C" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M 44.5 46 Q 49 49.5 53.5 46" stroke="#2C2C2C" strokeWidth="2" fill="none" strokeLinecap="round" />
            </>
          )}

          {/* Hidung, mulut, pipi, kumis */}
          <polygon points="39,52 43,52 41,54.5" fill="#FF8DA1" />
          <path d="M 38 56 Q 41 58.5 41 56 Q 41 58.5 44 56" stroke="#2C2C2C" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <circle cx="26" cy="53" r="3.8" fill="#FF8DA1" opacity="0.45" />
          <circle cx="56" cy="53" r="3.8" fill="#FF8DA1" opacity="0.45" />

          <line x1="20" y1="48" x2="9" y2="45" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="20" y1="53" x2="8" y2="54" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="62" y1="48" x2="73" y2="45" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="62" y1="53" x2="74" y2="54" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        {/* Bayangan lembut di bawah kaki */}
        <motion.div
          className="w-20 h-2 bg-black/10 rounded-full mx-auto -mt-2.5 blur-[2px]"
          animate={{ scaleX: [0.85, 1.12, 0.85] }}
          transition={{
            duration: stepSpeed * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>
    </div>
  )
}