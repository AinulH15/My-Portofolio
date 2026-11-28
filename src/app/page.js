'use client'

import Navbar from './components/Navbar'
import PhotoWithSkillCapsules from './components/PhotoWithSkillCapsules'
import CertificateSection from './components/CertificateSection'
import { useState, useEffect } from 'react'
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
    pictureImages: Array.from({ length: 5 }, (_, i) => `/asset/excelmate/${i + 1}.png`),
  },
  {
    id: 2,
    title: 'Medipulse',
    image: '/asset/Medipulse.png',
    role: 'UI/UX Designer',
    year: '2024',
    techStack: ['Figma', 'UI/UX Design', 'Prototyping'],
    techColors: ['bg-[#E99B9B]/20', 'bg-[#E99B9B]/20', 'bg-[#E99B9B]/20'],
    figmaLink: 'https://www.figma.com/design/PTR9lvXDvfh8qNV1rZwTys/Web-Pengingat-Obat?node-id=0-1&t=lnfPDjfkOsK0BSGJ-1',
    description: {
      en: 'Medipulse is a medication reminder website interface designed with a clean and user-friendly approach to help users manage medication schedules and monitor daily health activities.',
      id: 'Medipulse adalah antarmuka website pengingat obat yang dirancang dengan pendekatan bersih dan ramah pengguna untuk membantu mengelola jadwal minum obat dan memantau aktivitas kesehatan harian.',
    },
    type: 'medipulse',
    hasTabs: true,
    wireframeImages: Array.from({ length: 27 }, (_, i) => `/asset/wireframe/${i + 1}.png`),
    mockupImages: Array.from({ length: 23 }, (_, i) => `/asset/medipulse${i + 1}.png`),
    implementationImages: Array.from({ length: 22 }, (_, i) => `/asset/implementasi/${i + 1}.png`),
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
    pictureImages: ['/asset/padi1.png', '/asset/padi2.png', '/asset/padi3.png'],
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
    pictureImages: Array.from({ length: 16 }, (_, i) => `/asset/jokkaki${i + 1}.png`),
  },
]

const TAB_ACCENT_COLORS = [
  'bg-[#FFCACA]',
  'bg-[#B8E0D2]',
  'bg-[#FFE082]',
  'bg-[#D6C6E1]',
]

/* ============================================================
   KOMPONEN KECIL REUSABLE (lokal dalam file ini)
   ============================================================ */

function Dots() {
  return (
    <div className="flex justify-center gap-1.5">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="w-2 h-2 bg-[#E99B9B] border border-[#171717] rounded-full"></div>
      ))}
    </div>
  )
}

function SectionHeader({ label, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: '-100px' }}
      className="text-center mb-8 md:mb-10"
    >
      <div className="flex items-center justify-center gap-3 mb-2">
        <div className="w-8 md:w-10 h-0.5 bg-[#171717]"></div>
        <span className="px-2.5 py-0.5 bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] text-[10px] md:text-xs font-mono-pixel font-bold tracking-wide">
          ✦ {label} ✦
        </span>
        <div className="w-8 md:w-10 h-0.5 bg-[#171717]"></div>
      </div>
      <h2 className="text-2xl md:text-4xl font-black text-[#171717] tracking-tight font-mono-pixel">{title}</h2>
      {subtitle && <p className="text-[#2C2C2C] text-sm mt-3 font-mono-pixel">{subtitle}</p>}
    </motion.div>
  )
}

function ExternalLinkButton({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171717] text-white rounded-xl hover:bg-[#E99B9B] hover:text-black transition-all duration-150 text-sm font-mono-pixel font-bold border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717]"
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
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(true)

  const [activeBookIndex, setActiveBookIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeTab, setActiveTab] = useState('wireframe')
  const [lightboxImage, setLightboxImage] = useState(null)
  const [showPictureGrid, setShowPictureGrid] = useState(false)

  const fullName = 'Ainul Hidayah'

  useEffect(() => {
    if (isAnimating && currentIndex < fullName.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + fullName[currentIndex])
        setCurrentIndex(prev => prev + 1)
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

  const projects = PROJECTS_DATA.map(p => ({
    ...p,
    subtitle: p.subtitle ? p.subtitle[language] : undefined,
    description: p.description[language],
  }))

  const activeBookProject = projects[activeBookIndex] || projects[0]

  const closePopup = () => {
    setSelectedProject(null)
    setActiveTab('wireframe')
    setShowPictureGrid(false)
  }

  const openProject = (project) => {
    setActiveTab('wireframe')
    setShowPictureGrid(false)
    setSelectedProject(project)
  }

  const getCurrentImages = () => {
    if (!selectedProject || selectedProject.type !== 'medipulse') return []
    if (activeTab === 'wireframe') return selectedProject.wireframeImages
    if (activeTab === 'mockup') return selectedProject.mockupImages
    if (activeTab === 'implementation') return selectedProject.implementationImages
    return []
  }

  const tabLabels = {
    wireframe: t.projects.wireframe,
    mockup: t.projects.mockup,
    implementation: t.projects.implementation,
  }

  const isGalleryProject = ['padi', 'jokkaki', 'excelmate'].includes(selectedProject?.type)

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FFF8E7] pt-16 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">

          {/* HERO SECTION */}
          <section id="home" className="flex flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-12 min-h-[calc(100vh-8rem)]">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="flex-1 w-full">
              <div className="bg-white rounded-2xl p-5 md:p-8 border-2 border-[#171717] shadow-[6px_6px_0_0_#171717]">
                <div className="space-y-4 md:space-y-5">
                  <h3 className="text-[#171717] text-xs md:text-sm font-mono-pixel font-bold">{t.hero.hi}</h3>
                  <h1 className="text-[#E99B9B] text-3xl md:text-5xl lg:text-6xl font-black font-mono-pixel tracking-tight [text-shadow:2px_2px_0_#171717]">
                    {displayText}
                    {isAnimating && currentIndex < fullName.length && (
                      <span className="inline-block w-1 h-8 md:h-10 bg-[#171717] ml-1 animate-pulse"></span>
                    )}
                  </h1>
                  <div className="space-y-1">
                    <p className="text-[#171717] text-lg md:text-xl font-black font-mono-pixel tracking-tight">{t.hero.status}</p>
                    <p className="text-[#171717] text-base md:text-lg font-mono-pixel">{t.hero.role}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 md:w-8 h-0.5 bg-[#171717]"></div>
                    <p className="text-[#171717] text-xs font-mono-pixel font-bold">✦</p>
                    <div className="w-6 md:w-8 h-0.5 bg-[#171717]"></div>
                  </div>
                  <p className="text-[#2C2C2C] text-xs md:text-sm max-w-lg leading-relaxed font-mono-pixel">{t.hero.description}</p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={t.hero.cvFile}
                      download
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#E99B9B] border-2 border-[#171717] text-[#171717] rounded-xl hover:bg-[#FFE082] transition-all duration-150 font-bold text-xs md:text-sm font-mono-pixel shadow-[4px_4px_0_0_#171717] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717]"
                    >
                      <span>📄</span> {t.hero.downloadCv}
                    </a>
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#B8E0D2] border-2 border-[#171717] text-[#171717] rounded-xl hover:bg-[#D6C6E1] transition-all duration-150 font-bold text-xs md:text-sm font-mono-pixel shadow-[4px_4px_0_0_#171717] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717]"
                    >
                      {t.hero.viewProjects} <span>→</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="flex-1 flex justify-center w-full">
              <PhotoWithSkillCapsules />
            </motion.div>
          </section>

          {/* PROJECTS SECTION — INTERACTIVE BINDER BOOK */}
          <section id="projects" className="mt-16 md:mt-24">
            <SectionHeader label={t.projects.title.toUpperCase()} title={t.projects.title} />

            <div className="max-w-5xl mx-auto">
              {/* Binder Index Tabs */}
              <div className="flex flex-wrap items-end gap-2 pl-2 sm:pl-6">
                {projects.map((proj, idx) => {
                  const isActive = idx === activeBookIndex
                  const tabBg = TAB_ACCENT_COLORS[idx % TAB_ACCENT_COLORS.length]

                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setActiveBookIndex(idx)}
                      className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-t-xl border-2 border-b-0 border-[#171717] font-mono-pixel text-xs sm:text-sm font-black transition-all duration-150 flex items-center gap-2 cursor-pointer ${
                        isActive
                          ? `${tabBg} text-[#171717] translate-y-[2px] z-10 shadow-[3px_-2px_0_0_#171717]`
                          : 'bg-white text-[#2C2C2C] hover:bg-[#FFF5E4] opacity-85 hover:opacity-100'
                      }`}
                    >
                      <span className="text-[10px] px-1.5 py-0.5 bg-white border border-[#171717] rounded">
                        0{idx + 1}
                      </span>
                      <span>{proj.title}</span>
                    </button>
                  )
                })}
              </div>

              {/* Main Book Container */}
              <div className="relative bg-white rounded-2xl border-2 border-[#171717] shadow-[8px_8px_0_0_#171717] overflow-hidden">
                {/* Book Top Bar */}
                <div className={`px-4 sm:px-6 py-3 border-b-2 border-[#171717] flex flex-wrap items-center justify-between gap-2 ${TAB_ACCENT_COLORS[activeBookIndex % TAB_ACCENT_COLORS.length]}`}>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-white border-2 border-[#171717] rounded-md text-[10px] font-mono-pixel font-black text-[#171717]">
                      PAGE 0{activeBookIndex + 1} / 0{projects.length}
                    </span>
                    <span className="text-xs font-mono-pixel font-bold text-[#171717]">
                      • {activeBookProject.role}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-[#FFE082] border-2 border-[#171717] rounded-md text-[10px] font-mono-pixel font-black text-[#171717]">
                      {activeBookProject.year}
                    </span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setActiveBookIndex((prev) => (prev - 1 + projects.length) % projects.length)}
                        aria-label="Previous project page"
                        className="w-7 h-7 bg-white border-2 border-[#171717] rounded-lg font-mono-pixel font-black text-xs hover:bg-[#FFE082] active:translate-y-[1px] cursor-pointer"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveBookIndex((prev) => (prev + 1) % projects.length)}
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
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.22 }}
                      className="flex-1 grid grid-cols-1 lg:grid-cols-12"
                    >
                      {/* Halaman Kiri: Preview Layar */}
                      <div
                        onClick={() => openProject(activeBookProject)}
                        className="lg:col-span-6 p-5 sm:p-6 bg-[#FFFDF7] border-b-2 lg:border-b-0 lg:border-r-2 border-[#171717] flex flex-col justify-between cursor-pointer group"
                      >
                        <div className="relative aspect-video w-full rounded-xl overflow-hidden border-2 border-[#171717] shadow-[4px_4px_0_0_#171717] bg-[#FFF8E7]">
                          <img
                            src={activeBookProject.image}
                            alt={activeBookProject.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        <div className="mt-4 flex items-center justify-between text-[10px] font-mono-pixel text-[#2C2C2C]">
                          <span>✦ {activeBookProject.role}</span>
                          <span className="font-bold underline group-hover:text-[#E99B9B]">
                            {t.projects.viewDetails} ↗
                          </span>
                        </div>
                      </div>

                      {/* Halaman Kanan: Detail & Tech Stack */}
                      <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between bg-white">
                        <div>
                          <div className="mb-3">
                            <h3 className="text-2xl sm:text-3xl font-black text-[#171717] font-mono-pixel">
                              {activeBookProject.title}
                            </h3>
                            {activeBookProject.subtitle && (
                              <p className="text-xs text-[#2C2C2C] font-mono-pixel font-bold mt-1">
                                {activeBookProject.subtitle}
                              </p>
                            )}
                          </div>

                          <div className="p-3.5 rounded-xl bg-[#FFF8E7] border-2 border-[#171717] mb-4">
                            <p className="text-xs sm:text-sm text-[#171717] font-mono-pixel leading-relaxed">
                              {activeBookProject.description}
                            </p>
                          </div>

                          <div className="mb-5">
                            <div className="flex flex-wrap gap-1.5">
                              {activeBookProject.techStack.map((tech, i) => (
                                <span
                                  key={i}
                                  className={`text-[10px] sm:text-xs px-2.5 py-1 rounded-lg text-[#171717] border-2 border-[#171717] font-bold font-mono-pixel shadow-[2px_2px_0_0_#171717] ${activeBookProject.techColors?.[i] || 'bg-[#F5F0E8]'}`}
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="pt-4 border-t-2 border-dashed border-[#171717] flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => openProject(activeBookProject)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#E99B9B] text-[#171717] rounded-xl border-2 border-[#171717] shadow-[4px_4px_0_0_#171717] hover:bg-[#FFE082] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717] transition-all font-black text-xs sm:text-sm font-mono-pixel cursor-pointer"
                          >
                            <span>{t.projects.viewDetails}</span>
                            <span>→</span>
                          </button>

                          {activeBookProject.link && (
                            <ExternalLinkButton href={activeBookProject.link}>
                              Live Site
                            </ExternalLinkButton>
                          )}

                          {activeBookProject.figmaLink && (
                            <ExternalLinkButton href={activeBookProject.figmaLink}>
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
                          idx === activeBookIndex ? 'w-7 bg-[#E99B9B]' : 'w-2.5 bg-white hover:bg-[#FFE082]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CERTIFICATES */}
          <CertificateSection />

          {/* CONTACT SECTION */}
          <section id="contact" className="mt-16 md:mt-24 mb-12 md:mb-20">
            <SectionHeader label="CONTACT" title={t.contact.title} subtitle={t.contact.subtitle} />

            <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} viewport={{ once: true, margin: '-80px' }} className="max-w-2xl mx-auto">
              <div className="bg-white rounded-2xl p-6 md:p-8 border-2 border-[#171717] shadow-[6px_6px_0_0_#171717]">
                <div className="mb-6">
                  <Dots />
                </div>
                <div className="space-y-3">
                  <a href="mailto:ainulhidayah16@gmail.com" className="flex items-center gap-3 md:gap-4 p-3 bg-[#FFF8E7] rounded-xl border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] hover:bg-[#FFCACA]/40 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717] transition-all duration-150 group">
                    <div className="w-10 h-10 flex items-center justify-center text-2xl bg-white border-2 border-[#171717] rounded-lg">📧</div>
                    <div>
                      <p className="text-[9px] text-[#2C2C2C] font-mono-pixel font-bold tracking-wide">{t.contact.email}</p>
                      <p className="text-[#171717] font-bold text-xs md:text-sm font-mono-pixel">ainulhidayah16@gmail.com</p>
                    </div>
                  </a>
                  <a href="https://github.com/ainulh15" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 md:gap-4 p-3 bg-[#FFF8E7] rounded-xl border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] hover:bg-[#B8E0D2]/50 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717] transition-all duration-150 group">
                    <div className="w-10 h-10 flex items-center justify-center text-2xl bg-white border-2 border-[#171717] rounded-lg">🐙</div>
                    <div>
                      <p className="text-[9px] text-[#2C2C2C] font-mono-pixel font-bold tracking-wide">{t.contact.github}</p>
                      <p className="text-[#171717] font-bold text-xs md:text-sm font-mono-pixel">github.com/ainulh15</p>
                    </div>
                  </a>
                  <a href="https://www.linkedin.com/in/ainul-hidayah-519507149/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 md:gap-4 p-3 bg-[#FFF8E7] rounded-xl border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] hover:bg-[#D6C6E1]/50 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#171717] transition-all duration-150 group">
                    <div className="w-10 h-10 flex items-center justify-center text-2xl bg-white border-2 border-[#171717] rounded-lg">🔗</div>
                    <div>
                      <p className="text-[9px] text-[#2C2C2C] font-mono-pixel font-bold tracking-wide">{t.contact.linkedin}</p>
                      <p className="text-[#171717] font-bold text-xs md:text-sm font-mono-pixel">linkedin.com/in/ainul-hidayah</p>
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
      <motion.footer initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="bg-[#171717] text-white py-6 border-t-2 border-black">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-3">
            <Dots />
          </div>
          <p className="text-[9px] md:text-[10px] text-white/75 font-mono-pixel tracking-wide">
            © 2026 AINUL HIDAYAH — {t.footer}
          </p>
        </div>
      </motion.footer>

      {/* POPUP PROJECT */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto" onClick={closePopup}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative border-4 border-black rounded-2xl shadow-[8px_8px_0_0_#000000] w-[95%] max-w-3xl bg-[#FFF8E7] my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pt-6 pb-4 px-6 border-b-2 border-black">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-black font-mono-pixel">{selectedProject.title}</h2>
                  <p className="text-black opacity-80 mt-1 font-mono-pixel text-[10px] md:text-xs font-bold">
                    {selectedProject.role} | {selectedProject.year}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closePopup}
                  className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center hover:bg-[#E99B9B] hover:text-black transition-colors border-2 border-black shadow-[2px_2px_0_0_#171717] font-bold text-xl cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 max-h-[55vh] overflow-y-auto">
              <div className="mb-6">
                <p className="text-xs md:text-sm text-black opacity-90 font-mono-pixel leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className={`px-3 py-1 text-xs font-mono-pixel font-bold rounded-full border-2 border-black shadow-[2px_2px_0_0_#171717] text-black ${selectedProject.techColors?.[idx] || 'bg-[#F5F0E8]'}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.link && (
                <div className="mb-6">
                  <ExternalLinkButton href={selectedProject.link}>Kunjungi Website</ExternalLinkButton>
                </div>
              )}

              {selectedProject.figmaLink && (
                <div className="mb-6">
                  <ExternalLinkButton href={selectedProject.figmaLink}>🎨 {t.projects.figmaButton}</ExternalLinkButton>
                </div>
              )}

              {selectedProject.type === 'medipulse' && (
                <div className="mb-6 border-t-2 border-black pt-4">
                  <div className="flex gap-2 flex-wrap mb-4">
                    {['wireframe', 'mockup', 'implementation'].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => {
                          setActiveTab(tab)
                          setShowPictureGrid(true)
                        }}
                        className={`px-4 py-2 rounded-xl transition-all font-bold capitalize text-xs border-2 border-black shadow-[2px_2px_0_0_#171717] cursor-pointer ${
                          activeTab === tab ? 'bg-[#E99B9B] text-black' : 'bg-white text-black hover:bg-gray-100'
                        }`}
                      >
                        {tabLabels[tab]}
                      </button>
                    ))}
                  </div>
                  {showPictureGrid && (
                    <div className="mt-3">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {getCurrentImages().slice(0, 6).map((img, idx) => (
                          <div
                            key={idx}
                            className="relative aspect-video overflow-hidden rounded-xl cursor-pointer group shadow-[3px_3px_0_0_#171717] border-2 border-black"
                            onClick={() => setLightboxImage(img)}
                          >
                            <img
                              src={img}
                              alt={`${activeTab} ${idx + 1}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        ))}
                      </div>
                      {getCurrentImages().length > 6 && (
                        <p className="text-[10px] text-center mt-3 text-black font-mono-pixel font-bold">
                          +{getCurrentImages().length - 6} {t.projects.moreImages}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              {isGalleryProject && (
                <div className="mb-6 border-t-2 border-black pt-4">
                  <h4 className="text-lg font-bold text-black mb-4 font-mono-pixel">Screenshot Aplikasi</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedProject.pictureImages.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative aspect-video overflow-hidden rounded-xl cursor-pointer group shadow-[3px_3px_0_0_#171717] transition-shadow border-2 border-black"
                        onClick={() => setLightboxImage(img)}
                      >
                        <img
                          src={img}
                          alt={`Gallery ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 rounded-b-xl flex justify-between items-center bg-[#E2F0CB] border-t-2 border-black">
              <span className="text-[10px] font-mono-pixel font-bold text-black">✦ project archive</span>
              <span className="text-[10px] font-mono-pixel font-bold text-black">ESC / CLICK OUTSIDE TO CLOSE</span>
            </div>
          </motion.div>
        </div>
      )}

      {/* LIGHTBOX */}
      {lightboxImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute -top-8 md:-top-10 right-0 text-white/70 hover:text-white text-xl md:text-2xl transition-colors font-bold cursor-pointer"
            >
              ✕
            </button>
            <img src={lightboxImage} alt="Preview" className="w-full h-auto rounded-lg shadow-2xl border-4 border-[#FFF8E7]" />
          </motion.div>
        </motion.div>
      )}

      <style jsx global>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin 10s linear infinite; }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        .animate-float { animation: float 3s ease-in-out infinite; }
      `}</style>
    </>
  )
}