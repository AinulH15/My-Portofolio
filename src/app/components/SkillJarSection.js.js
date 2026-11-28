'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

const JAR_COLORS = {
  pink: '#FFCACA',
  mint: '#B8E0D2',
  sage: '#B5EAD7',
  peach: '#FFDAC1',
  lavender: '#D6C6E1',
  yellow: '#FFE082',
  cream: '#FFF8E7',
  paper: '#FFFDF7',
  dark: '#171717',
}

const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    name: 'Front-end',
    pillText: 'FE',
    color: JAR_COLORS.pink,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Responsive Design'],
    projects: ['Portfolio', 'Medipulse', 'Jokkaki'],
    descriptionEn: 'Experienced in creating responsive, modern, and user-friendly web interfaces.',
    descriptionId: 'Berpengalaman membuat antarmuka web yang responsif, modern, dan user friendly.',
  },
  {
    id: 'backend',
    name: 'Back-end',
    pillText: 'BE',
    color: JAR_COLORS.peach,
    skills: ['Java', 'Spring Boot', 'PHP', 'REST API', 'JWT', 'MVC', 'Clean Architecture'],
    projects: ['PADI', 'Jokkaki'],
    descriptionEn: 'Building scalable, secure, and maintainable backend APIs and architecture.',
    descriptionId: 'Membangun API dan arsitektur backend yang scalable, aman, dan maintainable.',
  },
  {
    id: 'database',
    name: 'Database',
    pillText: 'DB',
    color: JAR_COLORS.sage,
    skills: ['MySQL', 'MariaDB', 'SQL Query', 'Database Design', 'Indexing'],
    projects: ['PADI', 'Jokkaki'],
    descriptionEn: 'Efficient database design and optimized queries for best performance.',
    descriptionId: 'Desain database yang efisien, normalized, dan query yang dioptimasi.',
  },
  {
    id: 'tools',
    name: 'Tools',
    pillText: 'TL',
    color: JAR_COLORS.mint,
    skills: ['Git', 'GitHub', 'Figma', 'Postman', 'VS Code', 'Vercel'],
    projects: ['All projects'],
    descriptionEn: 'Familiar with various modern development tools for effective workflow.',
    descriptionId: 'Terbiasa dengan berbagai tools development modern untuk workflow yang efektif.',
  },
  {
    id: 'uiux',
    name: 'UI/UX',
    pillText: 'UX',
    color: JAR_COLORS.lavender,
    skills: ['Figma', 'Wireframing', 'Prototyping', 'User Research', 'Accessibility'],
    projects: ['Medipulse', 'Portfolio'],
    descriptionEn: 'Designing intuitive, aesthetic, and enjoyable interfaces to use.',
    descriptionId: 'Mendesain antarmuka yang intuitif, estetis, dan menyenangkan untuk digunakan.',
  },
]

function SkillDetailPopup({ category, allCategories, onSelectCategory, onClose }) {
  const { language, t } = useLanguage()

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const isOverview = category?.id === 'all'
  const description = isOverview
    ? language === 'en'
      ? 'Full-stack web development, clean system structure, database design, and UI/UX workflow across academic and freelance projects.'
      : 'Pengembangan web full-stack, struktur sistem yang rapi, perancangan basis data, serta alur UI/UX di berbagai proyek.'
    : language === 'en'
      ? category.descriptionEn
      : category.descriptionId

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 24 }}
        transition={{ duration: 0.22 }}
        className="w-[95%] max-w-lg bg-[#FFFDF7] border-4 border-[#171717] rounded-2xl shadow-[8px_8px_0_0_#171717] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-5 py-4 border-b-2 border-[#171717] flex items-center justify-between gap-3"
          style={{ backgroundColor: category?.color || JAR_COLORS.yellow }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-1 bg-white border-2 border-[#171717] rounded-lg text-xs font-black font-mono-pixel text-[#171717] shadow-[2px_2px_0_0_#171717]">
              SKIL
            </span>
            <h3 className="text-base sm:text-xl font-black font-mono-pixel text-[#171717] truncate">
              {isOverview
                ? language === 'en'
                  ? 'All Skill Stack'
                  : 'Semua Daftar Skill'
                : `${category.name} ${t?.popup?.skills || 'Skills'}`}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 shrink-0 bg-white text-[#171717] border-2 border-[#171717] rounded-lg shadow-[2px_2px_0_0_#171717] hover:bg-[#FFE082] active:translate-x-[1px] active:translate-y-[1px] font-black text-base flex items-center justify-center cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Category Switcher inside Popup */}
        <div className="px-5 pt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onSelectCategory({ id: 'all', name: 'ALL', color: JAR_COLORS.yellow })}
            className={`px-2.5 py-1 rounded-lg border-2 border-[#171717] text-[10px] font-black font-mono-pixel transition-all cursor-pointer ${
              isOverview
                ? 'bg-[#FFE082] text-[#171717] shadow-[2px_2px_0_0_#171717]'
                : 'bg-white text-[#2C2C2C] hover:bg-[#FFF8E7]'
            }`}
          >
            {language === 'en' ? 'All' : 'Semua'}
          </button>

          {allCategories.map((cat) => {
            const active = category?.id === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`px-2.5 py-1 rounded-lg border-2 border-[#171717] text-[10px] font-black font-mono-pixel transition-all cursor-pointer ${
                  active
                    ? 'text-[#171717] shadow-[2px_2px_0_0_#171717]'
                    : 'bg-white text-[#2C2C2C] hover:bg-[#FFF8E7]'
                }`}
                style={{ backgroundColor: active ? cat.color : undefined }}
              >
                {cat.name}
              </button>
            )
          })}
        </div>

        {/* Body */}
        <div className="p-5 max-h-[60vh] overflow-y-auto space-y-4">
          <p className="text-xs sm:text-sm font-mono-pixel text-[#171717] bg-[#FFF8E7] p-3.5 rounded-xl border-2 border-[#171717] leading-relaxed">
            {description}
          </p>

          {isOverview ? (
            <div className="space-y-3">
              {allCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="p-3.5 rounded-xl border-2 border-[#171717] bg-white shadow-[2px_2px_0_0_#171717]"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className="px-2.5 py-0.5 rounded-md border border-[#171717] text-xs font-black font-mono-pixel text-[#171717]"
                      style={{ backgroundColor: cat.color }}
                    >
                      {cat.name}
                    </span>
                    <span className="text-[10px] font-mono-pixel font-bold text-[#2C2C2C]">
                      {cat.projects.join(', ')}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 bg-[#FFF8E7] border border-[#171717] rounded-md text-[10px] font-mono-pixel font-bold text-[#171717]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div>
                <p className="text-[11px] font-black font-mono-pixel text-[#171717] inline-block px-2.5 py-0.5 bg-[#FFE082] border-2 border-[#171717] rounded-md mb-2.5">
                  ✦ {t?.popup?.skills?.toUpperCase() || 'SKILLS'} ✦
                </p>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-white border-2 border-[#171717] rounded-lg shadow-[2px_2px_0_0_#171717] text-xs font-mono-pixel font-bold text-[#171717]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-black font-mono-pixel text-[#171717] inline-block px-2.5 py-0.5 bg-[#B8E0D2] border-2 border-[#171717] rounded-md mb-2.5">
                  ✦ {t?.popup?.projects?.toUpperCase() || 'PROJECTS'} ✦
                </p>
                <div className="flex flex-wrap gap-2">
                  {category.projects.map((proj) => (
                    <span
                      key={proj}
                      className="px-3 py-1 bg-[#B8E0D2] border-2 border-[#171717] rounded-lg shadow-[2px_2px_0_0_#171717] text-xs font-mono-pixel font-black text-[#171717]"
                    >
                      ✓ {proj}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-[#FFF8E7] border-t-2 border-[#171717] flex items-center justify-between text-[10px] font-mono-pixel font-bold text-[#171717]">
          <span>✦ SKIL JAR ARCHIVE</span>
          <span>ESC / CLICK OUTSIDE TO CLOSE</span>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function SkillJarSection({ sectionId = 'skills' }) {
  const { language, t } = useLanguage()
  const [lidOpen, setLidOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState(null)

  const handleCapClick = () => {
    setLidOpen((prev) => !prev)
    setActiveCategory({ id: 'all', name: 'ALL', color: JAR_COLORS.yellow })
  }

  return (
    <section id={sectionId} className="mt-16 md:mt-24">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        viewport={{ once: true, margin: '-80px' }}
        className="text-center mb-8 md:mb-10"
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-8 md:w-10 h-0.5 bg-[#171717]"></div>
          <span className="px-2.5 py-0.5 bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] text-[10px] md:text-xs font-mono-pixel font-bold tracking-wide">
            ✦ SKIL JAR ✦
          </span>
          <div className="w-8 md:w-10 h-0.5 bg-[#171717]"></div>
        </div>
        <h2 className="text-2xl md:text-4xl font-black text-[#171717] tracking-tight font-mono-pixel">
          {language === 'en' ? 'Skill Bottle & Pills' : 'Botol & Butiran Skil'}
        </h2>
        <p className="text-[#2C2C2C] text-xs sm:text-sm mt-2.5 font-mono-pixel">
          {language === 'en'
            ? 'Click the bottle cap to view all skills, or click any pill/candy inside by category.'
            : 'Klik tutup botol untuk melihat semua skil, atau klik butiran di dalam sesuai kategori.'}
        </p>
      </motion.div>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border-2 border-[#171717] shadow-[8px_8px_0_0_#171717] p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Bottle / Jar with "SKIL" Label & Clickable Cap */}
          <div className="md:col-span-5 flex flex-col items-center">
            <button
              type="button"
              onClick={handleCapClick}
              className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
              aria-label="Klik tutup botol SKIL"
            >
              {/* Instruction Tag */}
              <span className="mb-2 px-3 py-1 bg-[#FFE082] text-[#171717] border-2 border-[#171717] rounded-lg shadow-[2px_2px_0_0_#171717] text-[10px] font-mono-pixel font-black group-hover:bg-[#FFCACA] transition-colors">
                {language === 'en' ? '👆 Click Cap to Open' : '👆 Klik Tutup Botol'}
              </span>

              {/* Bottle Cap (Tutup Botol) */}
              <motion.div
                animate={lidOpen ? { y: -10, rotate: -10 } : { y: 0, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className="w-28 h-8 bg-[#E99B9B] border-2 border-[#171717] rounded-t-xl shadow-[3px_3px_0_0_#171717] flex items-center justify-center z-10"
              >
                <div className="w-16 h-1 bg-[#171717]/30 rounded-full" />
              </motion.div>

              {/* Bottle Neck */}
              <div className="w-24 h-3 bg-[#FFF8E7] border-x-2 border-[#171717]" />

              {/* Bottle Body containing clickable Skill Pills/Candies */}
              <div className="relative w-52 sm:w-56 min-h-[230px] bg-[#FFFDF7] border-4 border-[#171717] rounded-3xl shadow-[6px_6px_0_0_#171717] p-4 flex flex-col justify-between overflow-hidden">
                {/* Glass Shine Highlight */}
                <div className="pointer-events-none absolute top-3 left-3 w-3 h-36 rounded-full bg-white/80 border border-[#171717]/20" />

                {/* Center Label "SKIL" */}
                <div className="my-1 mx-auto px-4 py-1.5 bg-[#FFE082] border-2 border-[#171717] rounded-xl shadow-[3px_3px_0_0_#171717] z-10">
                  <span className="text-sm font-black font-mono-pixel tracking-widest text-[#171717]">
                    SKIL
                  </span>
                </div>

                {/* Pile of Clickable Skill Pills / Candies */}
                <div className="grid grid-cols-2 gap-2 pt-2 z-10">
                  {SKILL_CATEGORIES.map((cat, idx) => (
                    <motion.button
                      key={cat.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveCategory(cat)
                      }}
                      whileHover={{ y: -3, scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      className={`px-2.5 py-2 rounded-full border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] text-[10px] sm:text-xs font-mono-pixel font-black text-[#171717] cursor-pointer ${
                        idx === SKILL_CATEGORIES.length - 1 ? 'col-span-2 mx-auto px-6' : ''
                      }`}
                      style={{ backgroundColor: cat.color }}
                    >
                      {cat.name}
                    </motion.button>
                  ))}
                </div>
              </div>
            </button>
          </div>

          {/* Right: Scannable HR Summary & Quick Category Buttons */}
          <div className="md:col-span-7 space-y-4">
            <div className="p-4 rounded-xl bg-[#FFF8E7] border-2 border-[#171717] shadow-[3px_3px_0_0_#171717]">
              <p className="text-[11px] font-black font-mono-pixel text-[#171717] mb-1">
                {language === 'en' ? '✦ QUICK SKILL OVERVIEW' : '✦ RINGKASAN KEAHLIAN'}
              </p>
              <p className="text-xs sm:text-sm font-mono-pixel text-[#2C2C2C] leading-relaxed">
                {language === 'en'
                  ? 'Select any pill inside the bottle or button below to inspect skills and related projects.'
                  : 'Pilih butiran di dalam botol atau tombol kategori di bawah untuk melihat detail skil dan proyek terkait.'}
              </p>
            </div>

            <div className="space-y-2.5">
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className="w-full text-left p-3 rounded-xl bg-white hover:bg-[#FFFDF5] border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717] transition-all flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-8 h-8 shrink-0 rounded-lg border-2 border-[#171717] flex items-center justify-center text-[10px] font-black font-mono-pixel text-[#171717]"
                      style={{ backgroundColor: cat.color }}
                    >
                      {cat.pillText}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-black font-mono-pixel text-[#171717]">
                        {cat.name}
                      </p>
                      <p className="text-[10px] font-mono-pixel text-[#2C2C2C] truncate">
                        {cat.skills.join(' • ')}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-black font-mono-pixel text-[#171717] shrink-0">→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeCategory && (
          <SkillDetailPopup
            category={activeCategory}
            allCategories={SKILL_CATEGORIES}
            onSelectCategory={setActiveCategory}
            onClose={() => {
              setActiveCategory(null)
              setLidOpen(false)
            }}
          />
        )}
      </AnimatePresence>
    </section>
  )
}