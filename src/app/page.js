'use client'

import Navbar from './components/Navbar'
import PhotoWithSkillCapsules from './components/PhotoWithSkillCapsules'
import CertificateSection from './components/CertificateSection'
import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'
import ChatBot from './components/ChatBot'

/* ============================================================
   DATA PROYEK (EN + ID digabung jadi satu array)
   ============================================================ */
const PROJECTS_DATA = [
  {
    id: 1,
    title: 'ExcelMate',
    subtitle: {
      en: 'Interactive Excel Learning Platform',
      id: 'Platform Belajar Excel Interaktif',
    },
    image: '/asset/excelmate/1.png',
    role: 'FullStack Developer',
    year: '2026',
    techStack: ['Next.js', 'Laravel', 'MySQL', 'Neo-Brutalism'],
    techColors: ['bg-[#B8E0D2]', 'bg-[#D6C6E1]', 'bg-[#FFE082]', 'bg-[#E99B9B]'],
    description: {
      en: 'Interactive web-based Microsoft Excel learning platform with mock spreadsheet simulations, step-by-step guided practice, and quizzes.',
      id: 'Platform belajar Microsoft Excel berbasis web interaktif dengan simulasi spreadsheet tiruan, guided practice langkah demi langkah, dan kuis.',
    },
    type: 'excelmate',
    hasTabs: false,
    link: 'https://excelmate.my.id',
    gallery: Array.from({ length: 5 }, (_, i) => ({
      src: `/asset/excelmate/${i + 1}.png`,
      modeKey: 'preview',
      label: { en: `Preview ${i + 1}`, id: `Tampilan ${i + 1}` },
    })),
  },
  {
    id: 2,
    title: 'Medipulse',
    image: '/asset/Medipulse.png',
    role: 'UI/UX Designer',
    year: '2024',
    techStack: ['Figma', 'UI/UX Design', 'Prototyping'],
    techColors: ['bg-[#E99B9B]/20', 'bg-[#E99B9B]/20', 'bg-[#E99B9B]/20'],
    figmaLink:
      'https://www.figma.com/design/PTR9lvXDvfh8qNV1rZwTys/Web-Pengingat-Obat?node-id=0-1&t=lnfPDjfkOsK0BSGJ-1',
    description: {
      en: 'Medipulse is a medication reminder website interface designed with a clean and user-friendly approach to help users manage medication schedules and monitor daily health activities.',
      id: 'Medipulse adalah antarmuka website pengingat obat yang dirancang dengan pendekatan bersih dan ramah pengguna untuk membantu mengelola jadwal minum obat dan memantau aktivitas kesehatan harian.',
    },
    type: 'medipulse',
    hasTabs: true,
    toggles: [
      { key: 'wireframe', badge: 'bg-[#FFCACA]' },
      { key: 'mockup', badge: 'bg-[#B8E0D2]' },
      { key: 'implementation', badge: 'bg-[#FFE082]' },
    ],
    gallery: [
      ...Array.from({ length: 27 }, (_, i) => ({
        src: `/asset/Wireframe/${i + 1}.png`,
        fallbacks: [`/asset/wireframe/${i + 1}.png`, '/asset/Medipulse.png'],
        modeKey: 'wireframe',
        label: { en: `Wireframe ${i + 1}`, id: `Wireframe ${i + 1}` },
      })),
      ...Array.from({ length: 23 }, (_, i) => ({
        src: `/asset/Medipulse${i + 1}.png`,
        fallbacks: [`/asset/medipulse${i + 1}.png`, '/asset/Medipulse.png'],
        modeKey: 'mockup',
        label: { en: `Mockup ${i + 1}`, id: `Mockup ${i + 1}` },
      })),
      ...Array.from({ length: 22 }, (_, i) => ({
        src: `/asset/Implementasi/${i + 1}.png`,
        fallbacks: [`/asset/implementasi/${i + 1}.png`, '/asset/Medipulse.png'],
        modeKey: 'implementation',
        label: { en: `Implementation ${i + 1}`, id: `Implementasi ${i + 1}` },
      })),
    ],
  },
  {
    id: 3,
    title: 'PADI',
    subtitle: {
      en: 'Pencarian Arsip dan Dokumen Informasi',
      id: 'Pencarian Arsip dan Dokumen Informasi',
    },
    image: '/asset/Padi.png',
    role: 'Fullstack Developer',
    year: '2025',
    techStack: ['Java Spring Boot', 'HTML/CSS/JS'],
    techColors: ['bg-[#E99B9B]/20', 'bg-[#E99B9B]/20'],
    description: {
      en: 'Web-based land book search system designed to simplify document searching and borrowing processes.',
      id: 'Sistem pencarian buku tanah berbasis web yang dirancang untuk menyederhanakan proses pencarian dan peminjaman dokumen.',
    },
    type: 'padi',
    hasTabs: false,
    gallery: ['/asset/padi1.png', '/asset/padi2.png', '/asset/padi3.png'].map(
      (src, i) => ({
        src,
        modeKey: 'preview',
        label: { en: `Screen ${i + 1}`, id: `Layar ${i + 1}` },
      })
    ),
  },
  {
    id: 4,
    title: 'Jokkaki',
    image: '/asset/Jokkaki.png',
    role: 'Fullstack Developer',
    year: '2025',
    techStack: ['HTML', 'CSS', 'JS'],
    techColors: ['bg-[#B8E0D2]', 'bg-[#D6C6E1]', 'bg-[#FFE082]'],
    description: {
      en: 'Interactive tourism polling website that allows users to vote for tourist destinations and view polling results.',
      id: 'Website polling wisata interaktif yang memungkinkan pengguna untuk memilih destinasi wisata dan melihat hasil polling.',
    },
    type: 'jokkaki',
    hasTabs: false,
    gallery: Array.from({ length: 16 }, (_, i) => ({
      src: `/asset/jokkaki${i + 1}.png`,
      modeKey: 'preview',
      label: { en: `Screen ${i + 1}`, id: `Layar ${i + 1}` },
    })),
  },
]

const TAB_ACCENT_COLORS = [
  'bg-[#FFCACA]',
  'bg-[#B8E0D2]',
  'bg-[#FFE082]',
  'bg-[#D6C6E1]',
]

/* ============================================================
   KOMPONEN GAMBAR DENGAN FALLBACK OTOMATIS
   ============================================================ */
function SmartAssetImage({
  src,
  fallbacks = [],
  alt,
  className = '',
  loading,
}) {
  const candidates = useMemo(
    () => Array.from(new Set([src, ...fallbacks].filter(Boolean))),
    [src, fallbacks]
  )
  const [attemptIndex, setAttemptIndex] = useState(0)

  useEffect(() => {
    setAttemptIndex(0)
  }, [candidates])

  const activeSrc = candidates[attemptIndex] || src

  const handleError = () => {
    if (attemptIndex < candidates.length - 1) {
      setAttemptIndex((prev) => prev + 1)
    }
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      className={className}
      loading={loading}
      onError={handleError}
    />
  )
}

/* ============================================================
   KOMPONEN KECIL REUSABLE (lokal dalam file ini)
   ============================================================ */

function Dots() {
  return (
    <div className="flex justify-center gap-1.5">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="w-2 h-2 bg-[#E99B9B] border border-[#171717] rounded-full"
        ></div>
      ))}
    </div>
  )
}

function SectionHeader({ label, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      viewport={{ once: true, margin: '-80px' }}
      className="text-center mb-6 sm:mb-10"
    >
      <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2">
        <div className="w-6 sm:w-10 h-0.5 bg-[#171717]"></div>
        <span className="px-2.5 py-0.5 bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] text-[10px] sm:text-xs font-mono-pixel font-bold tracking-wide">
          ✦ {label} ✦
        </span>
        <div className="w-6 sm:w-10 h-0.5 bg-[#171717]"></div>
      </div>
      <h2 className="text-2xl sm:text-4xl font-black text-[#171717] tracking-tight font-mono-pixel">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#2C2C2C] text-xs sm:text-sm mt-2 sm:mt-3 font-mono-pixel">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

function ExternalLinkButton({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 bg-[#171717] text-white rounded-xl hover:bg-[#E99B9B] hover:text-black transition-all duration-150 text-xs sm:text-sm font-mono-pixel font-bold border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717]"
    >
      {children} <span>↗</span>
    </a>
  )
}

/* ============================================================
   KOMPONEN UTAMA
   ============================================================ */
export default function Home() {
  const { language, t } = useLanguage()
  const langKey = language === 'en' ? 'en' : 'id'

  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(true)

  const [activeBookIndex, setActiveBookIndex] = useState(0)
  const [activeToggle, setActiveToggle] = useState('wireframe')
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0)
  const [lightboxImage, setLightboxImage] = useState(null)

  const fullName = 'Ainul Hidayah'

  useEffect(() => {
    if (isAnimating && currentIndex < fullName.length) {
      const timer = setTimeout(() => {
        setDisplayText((prev) => prev + fullName[currentIndex])
        setCurrentIndex((prev) => prev + 1)
      }, 100)
      return () => clearTimeout(timer)
    } else if (isAnimating && currentIndex === fullName.length) {
      const resetTimer = setTimeout(() => {
        setDisplayText('')
        setCurrentIndex(0)
      }, 3000)
      return () => clearTimeout(resetTimer)
    }
  }, [currentIndex, isAnimating, fullName])

  useEffect(() => {
    if (!lightboxImage) return
    const handleEsc = (e) => {
      if (e.key === 'Escape') setLightboxImage(null)
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [lightboxImage])

  const projects = useMemo(
    () =>
      PROJECTS_DATA.map((p) => ({
        ...p,
        subtitle: p.subtitle ? p.subtitle[langKey] : undefined,
        description: p.description[langKey],
      })),
    [langKey]
  )

  const activeBookProject = projects[activeBookIndex] || projects[0]
  const galleryItems = activeBookProject.gallery || []
  const safeGalleryIndex = Math.min(
    activeGalleryIndex,
    Math.max(galleryItems.length - 1, 0)
  )
  const currentGalleryItem = galleryItems[safeGalleryIndex]

  // Urutkan siluet/thumbnail mulai dari gambar yang sedang aktif
  const orderedThumbnails = useMemo(() => {
    if (!galleryItems.length) return []
    return galleryItems.map((item, offset) => {
      const realIndex = (safeGalleryIndex + offset) % galleryItems.length
      return {
        ...galleryItems[realIndex],
        realIndex,
      }
    })
  }, [galleryItems, safeGalleryIndex])

  useEffect(() => {
    setActiveGalleryIndex(0)
    const firstMode = activeBookProject.toggles?.[0]?.key || 'wireframe'
    setActiveToggle(firstMode)
  }, [activeBookIndex, activeBookProject])

  const handleToggleMode = (modeKey) => {
    setActiveToggle(modeKey)
    const matchedIdx = galleryItems.findIndex((item) => item.modeKey === modeKey)
    if (matchedIdx !== -1) {
      setActiveGalleryIndex(matchedIdx)
    }
  }

  const handleSelectGalleryIndex = (nextIdx) => {
    if (!galleryItems.length) return
    const normalized = (nextIdx + galleryItems.length) % galleryItems.length
    setActiveGalleryIndex(normalized)
    const targetMode = galleryItems[normalized]?.modeKey
    if (targetMode && activeBookProject.hasTabs) {
      setActiveToggle(targetMode)
    }
  }

  const tabLabels = {
    wireframe:
      t?.projects?.wireframe || (langKey === 'en' ? 'Wireframe' : 'Wireframe'),
    mockup: t?.projects?.mockup || (langKey === 'en' ? 'Mockup' : 'Mockup'),
    implementation:
      t?.projects?.implementation ||
      (langKey === 'en' ? 'Implementation' : 'Implementasi'),
  }

  const mainPreviewSrc = currentGalleryItem?.src || activeBookProject.image
  const mainPreviewFallbacks = currentGalleryItem?.fallbacks || []
  const mainPreviewLabel =
    currentGalleryItem?.label?.[langKey] || activeBookProject.title

  const uiText = {
    viewMode: langKey === 'en' ? 'VIEW MODE' : 'MODE TAMPILAN',
    zoomHint: langKey === 'en' ? 'Tap to Zoom' : 'Ketuk untuk Zoom',
    thumbHint:
      langKey === 'en'
        ? 'Tap thumbnail or <> to switch preview'
        : 'Ketuk siluet gambar atau <> untuk ganti tampilan',
    visitSite: langKey === 'en' ? 'Live Site' : 'Kunjungi Website',
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FFF8E7] pt-16 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
          {/* HERO SECTION */}
          <section
            id="home"
            className="flex flex-col-reverse md:flex-row items-center justify-between gap-6 sm:gap-12 min-h-[calc(100vh-8rem)]"
          >
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 w-full"
            >
              <div className="bg-white rounded-2xl p-4 sm:p-8 border-2 border-[#171717] shadow-[5px_5px_0_0_#171717] sm:shadow-[6px_6px_0_0_#171717]">
                <div className="space-y-3 sm:space-y-5">
                  <h3 className="text-[#171717] text-xs md:text-sm font-mono-pixel font-bold">
                    {t.hero.hi}
                  </h3>
                  <h1 className="text-[#E99B9B] text-3xl md:text-5xl lg:text-6xl font-black font-mono-pixel tracking-tight [text-shadow:2px_2px_0_#171717]">
                    {displayText}
                    {isAnimating && currentIndex < fullName.length && (
                      <span className="inline-block w-1 h-8 md:h-10 bg-[#171717] ml-1 animate-pulse"></span>
                    )}
                  </h1>
                  <div className="space-y-1">
                    <p className="text-[#171717] text-base sm:text-xl font-black font-mono-pixel tracking-tight">
                      {t.hero.status}
                    </p>
                    <p className="text-[#171717] text-sm sm:text-lg font-mono-pixel">
                      {t.hero.role}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 md:w-8 h-0.5 bg-[#171717]"></div>
                    <p className="text-[#171717] text-xs font-mono-pixel font-bold">
                      ✦
                    </p>
                    <div className="w-6 md:w-8 h-0.5 bg-[#171717]"></div>
                  </div>
                  <p className="text-[#2C2C2C] text-xs md:text-sm max-w-lg leading-relaxed font-mono-pixel">
                    {t.hero.description}
                  </p>
                  <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-2">
                    <a
                      href={t.hero.cvFile}
                      download
                      className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-[#E99B9B] border-2 border-[#171717] text-[#171717] rounded-xl hover:bg-[#FFE082] transition-all duration-150 font-bold text-xs md:text-sm font-mono-pixel shadow-[3px_3px_0_0_#171717] sm:shadow-[4px_4px_0_0_#171717] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717]"
                    >
                      <span>📄</span> {t.hero.downloadCv}
                    </a>
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-[#B8E0D2] border-2 border-[#171717] text-[#171717] rounded-xl hover:bg-[#D6C6E1] transition-all duration-150 font-bold text-xs md:text-sm font-mono-pixel shadow-[3px_3px_0_0_#171717] sm:shadow-[4px_4px_0_0_#171717] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717]"
                    >
                      {t.hero.viewProjects} <span>→</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 flex justify-center w-full"
            >
              <PhotoWithSkillCapsules />
            </motion.div>
          </section>

          {/* PROJECTS SECTION — INTERACTIVE BINDER BOOK (TANPA POPUP) */}
          <section id="projects" className="mt-12 sm:mt-24">
            <SectionHeader
              label={t.projects.title.toUpperCase()}
              title={t.projects.title}
            />

            <div className="max-w-6xl mx-auto">
              {/* Binder Index Tabs */}
              <div className="flex items-end justify-between gap-1.5 sm:gap-2 pl-1 sm:pl-6 pr-1 pb-[2px]">
                <div className="flex flex-1 items-end gap-1.5 sm:gap-2">
                  {projects.map((proj, idx) => {
                    const isActive = idx === activeBookIndex
                    const tabBg =
                      TAB_ACCENT_COLORS[idx % TAB_ACCENT_COLORS.length]

                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => setActiveBookIndex(idx)}
                        aria-label={`0${idx + 1} ${proj.title}`}
                        className={`flex-1 sm:flex-initial justify-center sm:justify-start px-2 sm:px-5 py-1.5 sm:py-2.5 rounded-t-xl border-2 border-b-0 border-[#171717] font-mono-pixel text-xs sm:text-sm font-black transition-all duration-150 flex items-center gap-1 sm:gap-2 cursor-pointer shrink-0 ${
                          isActive
                            ? `${tabBg} text-[#171717] translate-y-[2px] z-10 shadow-[2px_-2px_0_0_#171717] sm:shadow-[3px_-2px_0_0_#171717]`
                            : 'bg-white text-[#2C2C2C] hover:bg-[#FFF5E4] opacity-85 hover:opacity-100'
                        }`}
                      >
                        <span className="text-[11px] sm:text-[10px] sm:px-1.5 sm:py-0.5 sm:bg-white sm:border sm:border-[#171717] rounded">
                          0{idx + 1}
                        </span>
                        <span className="hidden sm:inline">{proj.title}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Main Book Container */}
              <div className="relative bg-white rounded-2xl border-2 border-[#171717] shadow-[5px_5px_0_0_#171717] sm:shadow-[8px_8px_0_0_#171717] overflow-hidden">
                {/* Book Top Bar */}
                <div
                  className={`px-3.5 sm:px-6 py-2.5 sm:py-3 border-b-2 border-[#171717] flex items-center justify-between gap-2 ${
                    TAB_ACCENT_COLORS[activeBookIndex % TAB_ACCENT_COLORS.length]
                  }`}
                >
                  <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <span className="px-2 py-0.5 bg-white border-2 border-[#171717] rounded-md text-[10px] font-mono-pixel font-black text-[#171717] shrink-0">
                      0{activeBookIndex + 1}/0{projects.length}
                    </span>
                    <span className="text-[11px] sm:text-xs font-mono-pixel font-bold text-[#171717] truncate">
                      • {activeBookProject.role}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <span className="px-2 py-0.5 bg-[#FFE082] border-2 border-[#171717] rounded-md text-[10px] font-mono-pixel font-black text-[#171717]">
                      {activeBookProject.year}
                    </span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveBookIndex(
                            (prev) =>
                              (prev - 1 + projects.length) % projects.length
                          )
                        }
                        aria-label="Previous project page"
                        className="w-7 h-7 bg-white border-2 border-[#171717] rounded-lg font-mono-pixel font-black text-xs hover:bg-[#FFE082] active:translate-y-[1px] cursor-pointer"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveBookIndex(
                            (prev) => (prev + 1) % projects.length
                          )
                        }
                        aria-label="Next project page"
                        className="w-7 h-7 bg-white border-2 border-[#171717] rounded-lg font-mono-pixel font-black text-xs hover:bg-[#FFE082] active:translate-y-[1px] cursor-pointer"
                      >
                        →
                      </button>
                    </div>
                  </div>
                </div>

                {/* Book Spread */}
                <div className="flex">
                  {/* Left Binder Holes */}
                  <div className="hidden sm:flex flex-col justify-between py-8 px-3 bg-[#FFF8E7] border-r-2 border-dashed border-[#171717] shrink-0">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="w-4 h-4 rounded-full bg-[#FFF8E7] border-2 border-[#171717] shadow-[inset_2px_2px_0_0_#171717]"
                      />
                    ))}
                  </div>

                  {/* Animated Page Content */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeBookProject.id}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.2 }}
                      className="flex-1 grid grid-cols-1 md:grid-cols-12"
                    >
                      {/* Cell Kiri: Gambar Utama + Tombol <> + Siluet Thumbnail di Bawah */}
                      <div className="md:col-span-6 p-3.5 sm:p-6 bg-[#FFFDF7] border-b-2 md:border-b-0 md:border-r-2 border-[#171717] flex flex-col justify-between">
                        <div>
                          <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] sm:shadow-[4px_4px_0_0_#171717] bg-[#FFF8E7]">
                            <button
                              type="button"
                              onClick={() => setLightboxImage(mainPreviewSrc)}
                              className="w-full h-full block cursor-zoom-in group focus:outline-none"
                              aria-label="Zoom project image"
                            >
                              <SmartAssetImage
                                src={mainPreviewSrc}
                                fallbacks={mainPreviewFallbacks}
                                alt={mainPreviewLabel}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </button>

                            {galleryItems.length > 1 && (
                              <>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleSelectGalleryIndex(
                                      safeGalleryIndex - 1
                                    )
                                  }}
                                  aria-label="Previous image"
                                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/95 hover:bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] font-mono-pixel font-black text-sm flex items-center justify-center cursor-pointer z-10"
                                >
                                  &lt;
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleSelectGalleryIndex(
                                      safeGalleryIndex + 1
                                    )
                                  }}
                                  aria-label="Next image"
                                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/95 hover:bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] font-mono-pixel font-black text-sm flex items-center justify-center cursor-pointer z-10"
                                >
                                  &gt;
                                </button>
                              </>
                            )}

                            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-white/95 border border-[#171717] text-[10px] font-mono-pixel font-black text-[#171717] pointer-events-none">
                              {mainPreviewLabel} ({safeGalleryIndex + 1}/
                              {galleryItems.length || 1})
                            </span>

                            <button
                              type="button"
                              onClick={() => setLightboxImage(mainPreviewSrc)}
                              className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-[#FFE082] border border-[#171717] text-[10px] font-mono-pixel font-black text-[#171717] cursor-pointer"
                            >
                              🔍 {uiText.zoomHint}
                            </button>
                          </div>

                          {/* Siluet / Thumbnail Gambar di Bawah (Urutan Sinkron dengan Gambar & Toggle Aktif) */}
                          {orderedThumbnails.length > 0 && (
                            <div className="mt-3">
                              <p className="text-[10px] font-mono-pixel font-bold text-[#2C2C2C] mb-1.5">
                                {uiText.thumbHint}
                              </p>
                              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                                {orderedThumbnails.map((item, posIdx) => {
                                  const isSelectedThumb = posIdx === 0
                                  return (
                                    <button
                                      key={`${item.src}-${item.realIndex}`}
                                      type="button"
                                      onClick={() =>
                                        handleSelectGalleryIndex(item.realIndex)
                                      }
                                      className={`relative w-16 h-11 sm:w-20 sm:h-14 rounded-lg overflow-hidden border-2 border-[#171717] shrink-0 transition-all cursor-pointer ${
                                        isSelectedThumb
                                          ? 'ring-2 ring-[#171717] shadow-[2px_2px_0_0_#171717] -translate-y-0.5 bg-white'
                                          : 'opacity-65 hover:opacity-95 bg-[#FFF8E7]'
                                      }`}
                                    >
                                      <SmartAssetImage
                                        src={item.src}
                                        fallbacks={item.fallbacks}
                                        alt={
                                          item.label?.[langKey] ||
                                          `Thumb ${item.realIndex + 1}`
                                        }
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                      />
                                      <span
                                        className={`absolute bottom-0 inset-x-0 px-1 py-0.5 text-[8px] font-mono-pixel font-black truncate border-t border-[#171717] ${
                                          isSelectedThumb
                                            ? 'bg-[#FFE082] text-[#171717]'
                                            : 'bg-white/90 text-[#2C2C2C]'
                                        }`}
                                      >
                                        {item.label?.[langKey] ||
                                          `#${item.realIndex + 1}`}
                                      </span>
                                    </button>
                                  )
                                })}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="mt-3 pt-2 border-t border-dashed border-[#171717]/40 flex items-center justify-between text-[10px] font-mono-pixel text-[#2C2C2C]">
                          <span>✦ {activeBookProject.role}</span>
                          <span className="font-bold">
                            {activeBookProject.year}
                          </span>
                        </div>
                      </div>

                      {/* Cell Kanan: Detail, Toggle di Dalam Cell & Tech Stack */}
                      <div className="md:col-span-6 p-4 sm:p-6 lg:p-7 flex flex-col justify-between bg-white">
                        <div>
                          <div className="mb-3">
                            <h3 className="text-xl sm:text-3xl font-black text-[#171717] font-mono-pixel">
                              {activeBookProject.title}
                            </h3>
                            {activeBookProject.subtitle && (
                              <p className="text-xs text-[#2C2C2C] font-mono-pixel font-bold mt-1">
                                {activeBookProject.subtitle}
                              </p>
                            )}
                          </div>

                          {/* Toggle di Dalam Cell (contoh: Wireframe / Mockup / Implementation) */}
                          {activeBookProject.hasTabs &&
                            activeBookProject.toggles?.length > 0 && (
                              <div className="mb-4 p-3 rounded-xl bg-[#FFFDF7] border-2 border-[#171717]">
                                <span className="block text-[10px] font-mono-pixel font-black text-[#666666] mb-2">
                                  {uiText.viewMode}
                                </span>
                                <div className="flex flex-wrap gap-2">
                                  {activeBookProject.toggles.map((tg) => {
                                    const isToggleActive =
                                      activeToggle === tg.key
                                    return (
                                      <button
                                        key={tg.key}
                                        type="button"
                                        onClick={() => handleToggleMode(tg.key)}
                                        className={`px-3 py-1.5 rounded-lg border-2 border-[#171717] font-mono-pixel text-xs font-black transition-all cursor-pointer ${
                                          isToggleActive
                                            ? `${tg.badge} text-[#171717] shadow-[2px_2px_0_0_#171717] -translate-y-0.5`
                                            : 'bg-white text-[#2C2C2C] hover:bg-[#FFF8E7]'
                                        }`}
                                      >
                                        {tabLabels[tg.key] || tg.key}
                                      </button>
                                    )
                                  })}
                                </div>
                              </div>
                            )}

                          <div className="p-3 sm:p-3.5 rounded-xl bg-[#FFF8E7] border-2 border-[#171717] mb-4">
                            <p className="text-xs sm:text-sm text-[#171717] font-mono-pixel leading-relaxed">
                              {activeBookProject.description}
                            </p>
                          </div>

                          <div className="mb-4">
                            <div className="flex flex-wrap gap-1.5">
                              {activeBookProject.techStack.map((tech, i) => (
                                <span
                                  key={i}
                                  className={`text-[10px] sm:text-xs px-2.5 py-1 rounded-lg text-[#171717] border-2 border-[#171717] font-bold font-mono-pixel shadow-[2px_2px_0_0_#171717] ${
                                    activeBookProject.techColors?.[i] ||
                                    'bg-[#F5F0E8]'
                                  }`}
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="pt-3.5 border-t-2 border-dashed border-[#171717] flex flex-wrap items-center gap-2.5 sm:gap-3">
                          {activeBookProject.link && (
                            <ExternalLinkButton href={activeBookProject.link}>
                              {uiText.visitSite}
                            </ExternalLinkButton>
                          )}

                          {activeBookProject.figmaLink && (
                            <ExternalLinkButton
                              href={activeBookProject.figmaLink}
                            >
                              🎨 {t.projects.figmaButton}
                            </ExternalLinkButton>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Book Bottom Page Dots */}
                <div className="px-4 py-2.5 bg-[#FFF8E7] border-t-2 border-[#171717] flex items-center justify-between">
                  <span className="text-[10px] font-mono-pixel font-bold text-[#2C2C2C]">
                    ✦ archive-book.v1
                  </span>
                  <div className="flex items-center gap-2">
                    {projects.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setActiveBookIndex(idx)}
                        aria-label={`Go to ${p.title}`}
                        className={`h-2.5 rounded-full border border-[#171717] transition-all cursor-pointer ${
                          idx === activeBookIndex
                            ? 'w-7 bg-[#E99B9B]'
                            : 'w-2.5 bg-white hover:bg-[#FFE082]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CERTIFICATES SECTION */}
          <div className="mt-20 sm:mt-28 lg:mt-32">
            <CertificateSection />
          </div>

          {/* CONTACT SECTION */}
          <section id="contact" className="mt-20 sm:mt-28 mb-12 sm:mb-20">
            <SectionHeader
              label="CONTACT"
              title={t.contact.title}
              subtitle={t.contact.subtitle}
            />

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true, margin: '-80px' }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-white rounded-2xl p-4 sm:p-8 border-2 border-[#171717] shadow-[5px_5px_0_0_#171717] sm:shadow-[6px_6px_0_0_#171717]">
                <div className="mb-6">
                  <Dots />
                </div>
                <div className="space-y-3">
                  <a
                    href="mailto:ainulhidayah16@gmail.com"
                    className="flex items-center gap-3 md:gap-4 p-3 bg-[#FFF8E7] rounded-xl border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] hover:bg-[#FFCACA]/40 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717] transition-all duration-150 group"
                  >
                    <div className="w-10 h-10 flex items-center justify-center text-2xl bg-white border-2 border-[#171717] rounded-lg shrink-0">
                      📧
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] text-[#2C2C2C] font-mono-pixel font-bold tracking-wide">
                        {t.contact.email}
                      </p>
                      <p className="text-[#171717] font-bold text-xs md:text-sm font-mono-pixel truncate">
                        ainulhidayah16@gmail.com
                      </p>
                    </div>
                  </a>
                  <a
                    href="https://github.com/ainulh15"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 md:gap-4 p-3 bg-[#FFF8E7] rounded-xl border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] hover:bg-[#B8E0D2]/50 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717] transition-all duration-150 group"
                  >
                    <div className="w-10 h-10 flex items-center justify-center text-2xl bg-white border-2 border-[#171717] rounded-lg shrink-0">
                      🐙
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] text-[#2C2C2C] font-mono-pixel font-bold tracking-wide">
                        {t.contact.github}
                      </p>
                      <p className="text-[#171717] font-bold text-xs md:text-sm font-mono-pixel truncate">
                        github.com/ainulh15
                      </p>
                    </div>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ainul-hidayah-519507149/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 md:gap-4 p-3 bg-[#FFF8E7] rounded-xl border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] hover:bg-[#D6C6E1]/50 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717] transition-all duration-150 group"
                  >
                    <div className="w-10 h-10 flex items-center justify-center text-2xl bg-white border-2 border-[#171717] rounded-lg shrink-0">
                      🔗
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] text-[#2C2C2C] font-mono-pixel font-bold tracking-wide">
                        {t.contact.linkedin}
                      </p>
                      <p className="text-[#171717] font-bold text-xs md:text-sm font-mono-pixel truncate">
                        linkedin.com/in/ainul-hidayah
                      </p>
                    </div>
                  </a>
                </div>
                <div className="mt-6 pt-4 border-t-2 border-[#171717] text-center">
                  <a
                    href={t.hero.cvFile}
                    download
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E99B9B] text-[#171717] border-2 border-[#171717] rounded-xl shadow-[4px_4px_0_0_#171717] hover:bg-[#FFE082] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717] transition-all duration-150 font-bold text-sm font-mono-pixel"
                  >
                    📄 {t.contact.downloadCv}
                  </a>
                </div>
              </div>
            </motion.div>
          </section>
        </div>
      </main>

      <ChatBot />

      {/* FOOTER */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-[#171717] text-white py-6 border-t-2 border-black"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-3">
            <Dots />
          </div>
          <p className="text-[9px] md:text-[10px] text-white/75 font-mono-pixel tracking-wide">
            © 2026 AINUL HIDAYAH — {t.footer}
          </p>
        </div>
      </motion.footer>

      {/* LIGHTBOX ZOOM */}
      {lightboxImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-3 sm:p-6"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close zoom"
            className="fixed top-3 right-3 sm:top-6 sm:right-6 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] hover:bg-[#FFCACA] font-mono-pixel font-black text-lg flex items-center justify-center cursor-pointer z-[70]"
          >
            ✕
          </button>

          <motion.div
            initial={{ scale: 0.92 }}
            animate={{ scale: 1 }}
            className="relative max-w-5xl max-h-[88vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <SmartAssetImage
              src={lightboxImage}
              alt="Preview"
              className="max-w-full max-h-[88vh] w-auto h-auto object-contain rounded-lg shadow-2xl border-2 sm:border-4 border-[#FFF8E7] bg-white"
            />
          </motion.div>
        </motion.div>
      )}

      <style jsx global>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin 10s linear infinite;
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  )
}