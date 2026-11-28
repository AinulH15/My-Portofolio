'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'

const CAPSULE_SKILLS = [
  {
    id: 'frontend',
    name: 'Front-end',
    color: '#FFCACA',
    positionClass: 'md:-top-3 md:-left-10',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Responsive Design'],
    projects: ['Portfolio', 'Medipulse', 'Jokkaki'],
    descEn: 'Experienced in creating responsive, modern, and user-friendly web interfaces.',
    descId: 'Berpengalaman membuat antarmuka web yang responsif, modern, dan user friendly.',
  },
  {
    id: 'backend',
    name: 'Back-end',
    color: '#FFDAC1',
    positionClass: 'md:top-10 md:-right-14',
    skills: ['Java', 'Spring Boot', 'PHP', 'REST API', 'JWT', 'MVC', 'Clean Architecture'],
    projects: ['PADI', 'Jokkaki'],
    descEn: 'Building scalable, secure, and maintainable backend APIs and architecture.',
    descId: 'Membangun API dan arsitektur backend yang scalable, aman, dan maintainable.',
  },
  {
    id: 'database',
    name: 'Database',
    color: '#B5EAD7',
    positionClass: 'md:bottom-12 md:-left-14',
    skills: ['MySQL', 'MariaDB', 'SQL Query', 'Database Design', 'Indexing'],
    projects: ['PADI', 'Jokkaki'],
    descEn: 'Efficient database design and optimized queries for best performance.',
    descId: 'Desain database yang efisien, normalized, dan query yang dioptimasi.',
  },
  {
    id: 'tools',
    name: 'Tools',
    color: '#B8E0D2',
    positionClass: 'md:-bottom-4 md:-right-8',
    skills: ['Git', 'GitHub', 'Figma', 'Postman', 'VS Code', 'Vercel'],
    projects: ['All projects'],
    descEn: 'Familiar with various modern development tools for effective workflow.',
    descId: 'Terbiasa dengan berbagai tools development modern untuk workflow yang efektif.',
  },
  {
    id: 'uiux',
    name: 'UI/UX',
    color: '#D6C6E1',
    positionClass: 'md:-bottom-6 md:left-1/2 md:-translate-x-1/2',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'User Research', 'Accessibility'],
    projects: ['Medipulse', 'Portfolio'],
    descEn: 'Designing intuitive, aesthetic, and enjoyable interfaces to use.',
    descId: 'Mendesain antarmuka yang intuitif, estetis, dan menyenangkan untuk digunakan.',
  },
]

export default function PhotoWithSkillCapsules() {
  const { language, t } = useLanguage()
  const [selectedSkill, setSelectedSkill] = useState(null)

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedSkill(null)
    }
    if (selectedSkill) {
      window.addEventListener('keydown', handleEsc)
    }
    return () => window.removeEventListener('keydown', handleEsc)
  }, [selectedSkill])

  return (
    <div className="relative flex flex-col items-center w-full max-w-md mx-auto">
      {/* Lingkaran Foto Utama */}
      <div className="relative group my-4 md:my-6">
        <div className="absolute -inset-3 md:-inset-4 rounded-full animate-float pointer-events-none">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#171717] animate-spin-slow" />
        </div>

        <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-[#171717] shadow-[6px_6px_0_0_#171717] animate-float bg-[#FFCACA]">
          <Image src="/asset/me.png" alt="Ainul Hidayah" fill className="object-cover" priority />
        </div>

        {/* Kapsul Skill di Sekitar Foto (Desktop) */}
        <div className="hidden md:block">
          {CAPSULE_SKILLS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedSkill(item)}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, idx % 2 === 0 ? -5 : 5, 0],
              }}
              transition={{
                opacity: { duration: 0.3, delay: idx * 0.08 },
                scale: { duration: 0.3, delay: idx * 0.08 },
                y: { duration: 2.8 + idx * 0.3, repeat: Infinity, ease: 'easeInOut' },
              }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.96 }}
              style={{ backgroundColor: item.color }}
              className={`absolute ${item.positionClass} z-20 px-3.5 py-1.5 rounded-full border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] font-mono-pixel font-black text-xs text-[#171717] cursor-pointer whitespace-nowrap`}
            >
              {item.name}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Kapsul Skill untuk Mobile */}
      <div className="flex md:hidden flex-wrap justify-center gap-2 mt-2">
        {CAPSULE_SKILLS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedSkill(item)}
            style={{ backgroundColor: item.color }}
            className="px-3 py-1 rounded-full border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] font-mono-pixel font-black text-[11px] text-[#171717] cursor-pointer"
          >
            {item.name}
          </button>
        ))}
      </div>

      {/* Pop-up Detail Skill saat Kapsul Diklik */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setSelectedSkill(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              className="w-[95%] max-w-md bg-[#FFFDF7] border-4 border-[#171717] rounded-2xl shadow-[8px_8px_0_0_#171717] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="px-5 py-4 border-b-2 border-[#171717] flex items-center justify-between"
                style={{ backgroundColor: selectedSkill.color }}
              >
                <h3 className="text-lg font-black font-mono-pixel text-[#171717]">
                  {selectedSkill.name} {t?.popup?.skills || 'Skills'}
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  className="w-8 h-8 bg-white text-[#171717] border-2 border-[#171717] rounded-lg shadow-[2px_2px_0_0_#171717] hover:bg-[#FFE082] font-black flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="p-5 space-y-4">
                <p className="text-xs sm:text-sm font-mono-pixel text-[#171717] bg-[#FFF8E7] p-3 rounded-xl border-2 border-[#171717] leading-relaxed">
                  {language === 'en' ? selectedSkill.descEn : selectedSkill.descId}
                </p>

                <div>
                  <p className="text-[10px] font-black font-mono-pixel text-[#171717] mb-2">
                    ✦ {t?.popup?.skills?.toUpperCase() || 'SKILLS'}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedSkill.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 bg-white border-2 border-[#171717] rounded-lg shadow-[2px_2px_0_0_#171717] text-[11px] font-mono-pixel font-bold text-[#171717]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-black font-mono-pixel text-[#171717] mb-2">
                    ✦ {t?.popup?.projects?.toUpperCase() || 'PROJECTS'}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedSkill.projects.map((p) => (
                      <span
                        key={p}
                        className="px-2.5 py-1 bg-[#B8E0D2] border-2 border-[#171717] rounded-lg shadow-[2px_2px_0_0_#171717] text-[11px] font-mono-pixel font-black text-[#171717]"
                      >
                        ✓ {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}