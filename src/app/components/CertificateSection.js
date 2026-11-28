'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

const certificatesData = [
  {
    id: 1,
    title: 'IT Full Stack Developer: Mastering Web Development Blending With Data Science',
    issuer: 'PT Rakamin Kolektif Madani',
    program: 'MSIB Angkatan 7',
    period: {
      id: '6 September – 31 Desember 2024',
      en: 'September 6 – December 31, 2024',
    },
    year: '2024',
    category: {
      id: 'Full Stack Development',
      en: 'Full Stack Development',
    },
    image: '/asset/certificate/rakamin.jpg',
    description: {
      id: 'Menyelesaikan program intensif pengembangan full-stack yang mencakup pengembangan web modern, integrasi data science, serta praktik terbaik di industri.',
      en: 'Completed intensive full-stack development program covering modern web development, data science integration, and industry best practices.',
    },
    skills: [
      'Full Stack Development',
      'Data Science',
      'Web Development',
      'Industry Best Practices',
    ],
    type: 'certificate',
  },
  {
    id: 2,
    title: 'Web Development Pemula – Special Challenge',
    issuer: 'Skillvul',
    date: {
      id: '14 Juli 2023',
      en: 'July 14, 2023',
    },
    year: '2023',
    category: {
      id: 'Web Development',
      en: 'Web Development',
    },
    image: '/asset/certificate/Skilvul.jpg',
    description: {
      id: 'Menyelesaikan tantangan khusus pengembangan web tingkat pemula yang menunjukkan pemahaman dasar HTML, CSS, dan JavaScript.',
      en: 'Completed special challenge in beginner web development, demonstrating proficiency in HTML, CSS, and JavaScript fundamentals.',
    },
    skills: ['HTML', 'CSS', 'JavaScript', 'Web Development'],
    type: 'certificate',
  },
  {
    id: 3,
    title: 'Cloud Computing PBK',
    issuer: 'BBPVP Makassar – Kementerian Ketenagakerjaan RI',
    period: {
      id: 'Oktober – Desember 2024',
      en: 'October – December 2024',
    },
    year: '2024',
    category: {
      id: 'Cloud Computing',
      en: 'Cloud Computing',
    },
    image: '/asset/certificate/Pelatihan_cloudcomputing.jpeg',
    description: {
      id: 'Menyelesaikan program pelatihan cloud computing yang mencakup infrastruktur cloud, proses deployment, dan layanan cloud modern.',
      en: 'Completed cloud computing training program covering cloud infrastructure, deployment, and modern cloud services.',
    },
    skills: [
      'Cloud Computing',
      'Cloud Infrastructure',
      'Deployment',
      'Cloud Services',
    ],
    type: 'certificate',
  },
  {
    id: 4,
    title: 'Bank Muamalat Business Intelligence Analyst',
    issuer: 'PT Rakamin Kolektif Madani & Bank Muamalat',
    program: 'Project-Based Internship',
    period: {
      id: '6 Januari – 3 Februari 2025',
      en: 'January 6 – February 3, 2025',
    },
    year: '2025',
    category: {
      id: 'Business Intelligence',
      en: 'Business Intelligence',
    },
    image: '/asset/certificate/pbi.jpg',
    description: {
      id: 'Berhasil menyelesaikan program Project-Based Internship sebagai Business Intelligence Analyst di Bank Muamalat. Keterampilan yang dipelajari meliputi Business Acumen, Data Visualization, dan pengolahan data menggunakan Excel.',
      en: 'Successfully completed the Bank Muamalat Business Intelligence Analyst Project Based Internship Program at Bank Muamalat. Skills learned include Business Acumen, Data Visualization, and Excel Data Processing.',
    },
    skills: [
      'Business Acumen',
      'Data Visualization',
      'Excel Data Processing',
      'Business Intelligence',
    ],
    credential: '325104IAPAGIB122025',
    type: 'certificate',
  },
]

const achievementsData = [
  {
    id: 101,
    title: 'Rancang Bangun Sistem Terbaik',
    organization: 'Universitas Ichsan Sidenreng Rappang',
    year: '2026',
    category: {
      id: 'Penghargaan',
      en: 'Achievement',
    },
    image: '/asset/certificate/Sertifikat_penghargaan_kampus.jpg',
    description: {
      id: 'Penghargaan atas perumusan solusi teknologi yang inovatif, terstruktur, dan aplikatif melalui proyek tugas akhir berjudul "Penerapan Clean Architecture pada Website Manajemen Arsip Digital di Kantor Pertanahan Kabupaten Sidenreng Rappang".',
      en: 'Recognition for successfully formulating an innovative, structured, and applicable technology solution through the final thesis project titled "Penerapan Clean Architecture pada Website Manajemen Arsip Digital di Kantor Pertanahan Kabupaten Sidenreng Rappang".',
    },
    skills: [
      'Clean Architecture',
      'Web Application Development',
      'Digital Archive Management',
      'System Design',
      'Software Development',
    ],
    type: 'achievement',
  },
  {
    id: 102,
    title: 'Piagam Aplikasi PADI',
    organization: 'Kantor Pertanahan Kabupaten Sidenreng Rappang',
    year: '2025',
    category: {
      id: 'Penghargaan',
      en: 'Achievement',
    },
    image: '/asset/certificate/Piagam_penghargaan.png',
    description: {
      id: 'Penghargaan atas kontribusi dalam pengembangan aplikasi PADI (Pencarian Arsip dan Dokumen Informasi) selama magang di Kantor Pertanahan Kabupaten Sidenreng Rappang, meliputi inovasi, dedikasi, dan kolaborasi dalam membangun sistem manajemen arsip digital.',
      en: 'Recognition for contribution to the development of PADI (Pencarian Arsip dan Dokumen Informasi) during an internship at the Land Office of Sidenreng Rappang. The contribution involved innovation, dedication, and collaboration in developing a digital archive management solution.',
    },
    skills: [
      'Web Application Development',
      'Digital Archive Management',
      'System Development',
      'Problem Solving',
      'Collaboration',
    ],
    type: 'achievement',
  },
]

const HEADER_COLORS = [
  'bg-[#B8E0D2]',
  'bg-[#FFCACA]',
  'bg-[#FFE082]',
  'bg-[#D6C6E1]',
]

const PAGE_TAB_COLORS = [
  '#FFCACA',
  '#B8E0D2',
  '#FFE082',
  '#D6C6E1',
  '#CBE4DE',
  '#FAD2E1',
]

const SKILL_BADGE_COLORS = [
  'bg-[#B8E0D2]',
  'bg-[#D6C6E1]',
  'bg-[#FFE082]',
  'bg-[#FFCACA]',
]

function resolveLocaleText(value, lang) {
  if (!value) return ''
  if (typeof value === 'string') return value
  return value[lang] || value.id || value.en || ''
}

export default function CertificateSection() {
  const langContext = useLanguage()
  const { t } = langContext

  // Deteksi bahasa aktif secara aman dari context atau teks terjemahan
  const activeLang = useMemo(() => {
    const rawLang =
      langContext?.language ||
      langContext?.lang ||
      langContext?.locale ||
      ''
    if (typeof rawLang === 'string' && rawLang.toLowerCase().startsWith('en')) {
      return 'en'
    }
    if (typeof rawLang === 'string' && rawLang.toLowerCase().startsWith('id')) {
      return 'id'
    }
    if (t?.certificates?.all?.toLowerCase() === 'all') {
      return 'en'
    }
    return 'id'
  }, [langContext, t])

  const ui = useMemo(() => {
    if (activeLang === 'en') {
      return {
        summary: 'Summary',
        skills: 'Competencies / Skills',
        category: 'Category',
        period: 'Period / Date',
        credentialId: 'Credential ID',
        status: 'Status',
        verified: 'Verified',
        officialAward: 'Official Award',
        clickToZoom: 'Click to Zoom',
        closeZoom: 'Close image zoom',
        fullCellNote: '✦ Full Details in Cell',
        selectTabNote: 'Select a bookmark tab on the right',
      }
    }
    return {
      summary: 'Ringkasan',
      skills: 'Kompetensi / Skill',
      category: 'Kategori',
      period: 'Periode / Tanggal',
      credentialId: 'Kredensial ID',
      status: 'Status',
      verified: 'Terverifikasi',
      officialAward: 'Penghargaan Resmi',
      clickToZoom: 'Klik untuk Zoom',
      closeZoom: 'Tutup zoom gambar',
      fullCellNote: '✦ Detail Lengkap di Cell',
      selectTabNote: 'Pilih tab penanda di kanan',
    }
  }, [activeLang])

  const [filter, setFilter] = useState('all')
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomedImage, setZoomedImage] = useState(null)

  const allItems = [...certificatesData, ...achievementsData]

  const filteredItems =
    filter === 'all'
      ? allItems
      : allItems.filter((item) => item.type === filter)

  useEffect(() => {
    setActiveIndex(0)
  }, [filter])

  useEffect(() => {
    if (!zoomedImage) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setZoomedImage(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [zoomedImage])

  const safeIndex = Math.min(activeIndex, Math.max(filteredItems.length - 1, 0))
  const currentItem = filteredItems[safeIndex] || allItems[0]
  const isCert = currentItem.type === 'certificate'
  const topBarBg = HEADER_COLORS[safeIndex % HEADER_COLORS.length]

  const itemCategory = resolveLocaleText(currentItem.category, activeLang)
  const itemDescription = resolveLocaleText(currentItem.description, activeLang)
  const itemPeriod = resolveLocaleText(
    currentItem.period || currentItem.date || currentItem.year,
    activeLang
  )

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
    )
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % filteredItems.length)
  }

  return (
    <section id="certificates" className="mt-16 md:mt-24 w-full">
      {/* Header */}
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
            ✦ {t.certificates.title.toUpperCase()} ✦
          </span>
          <div className="w-8 md:w-10 h-0.5 bg-[#171717]"></div>
        </div>
        <h2 className="text-2xl md:text-4xl font-black text-[#171717] tracking-tight font-mono-pixel">
          {t.certificates.title}
        </h2>
        <p className="text-[#2C2C2C] text-sm mt-3 font-mono-pixel">
          {t.certificates.subtitle}
        </p>
      </motion.div>

      <div className="w-full max-w-[1440px] mx-auto px-2 sm:px-4">
        {/* Top Filter Tabs */}
        <div className="flex flex-wrap items-end justify-between gap-2 pl-2 sm:pl-6 pr-2">
          <div className="flex flex-wrap items-end gap-2">
            {[
              { key: 'all', label: t.certificates.all, bg: 'bg-[#FFE082]' },
              {
                key: 'certificate',
                label: t.certificates.certificates,
                bg: 'bg-[#FFCACA]',
              },
              {
                key: 'achievement',
                label: t.certificates.achievements,
                bg: 'bg-[#B8E0D2]',
              },
            ].map((category) => {
              const isActive = filter === category.key
              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => setFilter(category.key)}
                  className={`
                    px-4 py-2 rounded-t-xl text-xs md:text-sm font-mono-pixel font-black
                    transition-all duration-150 flex items-center gap-1.5
                    border-2 border-b-0 border-[#171717] cursor-pointer
                    ${
                      isActive
                        ? `${category.bg} text-[#171717] translate-y-[2px] z-10 shadow-[3px_-2px_0_0_#171717]`
                        : 'bg-white text-[#2C2C2C] hover:bg-[#FFF5E4] opacity-85 hover:opacity-100'
                    }
                  `}
                >
                  <span>{category.label}</span>
                  {isActive && <span className="text-xs">✦</span>}
                </button>
              )
            })}
          </div>

          <span className="mb-1.5 px-2.5 py-0.5 bg-white border-2 border-[#171717] rounded-md text-[10px] font-bold text-[#171717] font-mono-pixel">
            {filteredItems.length}{' '}
            {filteredItems.length === 1
              ? t.certificates.itemFound
              : t.certificates.found}
          </span>
        </div>

        {/* Buku Tebal Berlapis + Tab Penanda di Sela Halaman Kanan */}
        <div className="relative flex flex-col lg:flex-row items-stretch">
          <div className="relative z-20 flex-1 w-full">
            {/* Ketebalan Halaman Buku di Sisi Kanan */}
            <div className="hidden sm:block absolute top-1.5 bottom-1.5 -right-2.5 w-3 rounded-r-xl bg-[#FFFDF7] border-2 border-l-0 border-[#171717] pointer-events-none" />
            <div className="hidden sm:block absolute top-3 bottom-3 -right-4 w-2 rounded-r-xl bg-[#FFF8E7] border-2 border-l-0 border-[#171717] pointer-events-none" />

            {/* Main Showcase Card ("Halaman Buku" Besar Memenuhi Layar) */}
            <div className="relative bg-white rounded-2xl border-2 border-[#171717] shadow-[8px_8px_0_0_#171717] overflow-hidden">
              {/* Top Pastel Bar */}
              <div
                className={`px-4 sm:px-7 py-3.5 border-b-2 border-[#171717] flex flex-wrap items-center justify-between gap-2 ${topBarBg}`}
              >
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-white border-2 border-[#171717] rounded-md text-[10px] sm:text-xs font-mono-pixel font-black text-[#171717]">
                    ITEM 0{safeIndex + 1} / 0{filteredItems.length}
                  </span>
                  <span className="text-xs sm:text-sm font-mono-pixel font-bold text-[#171717]">
                    • {isCert ? t.certificates.certificate : t.certificates.achievement}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-[#FFE082] border-2 border-[#171717] rounded-md text-[10px] sm:text-xs font-mono-pixel font-black text-[#171717]">
                    {currentItem.year}
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous certificate"
                      className="w-8 h-8 bg-white border-2 border-[#171717] rounded-lg font-mono-pixel font-black text-xs hover:bg-[#FFE082] active:translate-y-[1px] cursor-pointer"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next certificate"
                      className="w-8 h-8 bg-white border-2 border-[#171717] rounded-lg font-mono-pixel font-black text-xs hover:bg-[#FFE082] active:translate-y-[1px] cursor-pointer"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>

              {/* 2-Column Content: Semua Detail Langsung di Cell, Klik Gambar untuk Zoom Gede */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]"
                >
                  {/* Cell Kiri: Gambar Sertifikat / Penghargaan */}
                  <div className="lg:col-span-7 p-5 sm:p-8 bg-[#FFFDF7] border-b-2 lg:border-b-0 lg:border-r-2 border-[#171717] flex flex-col justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        setZoomedImage({
                          src: currentItem.image,
                          title: currentItem.title,
                        })
                      }
                      title={ui.clickToZoom}
                      className="group relative w-full min-h-[320px] sm:min-h-[420px] flex-1 rounded-xl overflow-hidden border-2 border-[#171717] shadow-[5px_5px_0_0_#171717] bg-white p-2 sm:p-4 flex items-center justify-center cursor-zoom-in focus:outline-none"
                    >
                      <img
                        src={currentItem.image}
                        alt={currentItem.title}
                        className="w-full h-full max-h-[560px] object-contain rounded-lg group-hover:scale-[1.02] transition-transform duration-300"
                        loading="lazy"
                      />
                      <span className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] text-[10px] sm:text-xs font-mono-pixel font-black">
                        🔍 {ui.clickToZoom}
                      </span>
                    </button>

                    {/* Metadata Cell Kiri */}
                    <div className="mt-4 pt-3 border-t-2 border-dashed border-[#171717] grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[10px] sm:text-xs font-mono-pixel">
                      <div className="p-2.5 rounded-lg bg-white border border-[#171717]">
                        <span className="block text-[#666666] font-bold text-[10px] uppercase">
                          {ui.category}
                        </span>
                        <span className="font-black text-[#171717]">
                          {itemCategory}
                        </span>
                      </div>

                      <div className="p-2.5 rounded-lg bg-white border border-[#171717]">
                        <span className="block text-[#666666] font-bold text-[10px] uppercase">
                          {ui.period}
                        </span>
                        <span className="font-black text-[#171717]">
                          {itemPeriod}
                        </span>
                      </div>

                      <div className="p-2.5 rounded-lg bg-white border border-[#171717]">
                        <span className="block text-[#666666] font-bold text-[10px] uppercase">
                          {currentItem.credential ? ui.credentialId : ui.status}
                        </span>
                        <span className="font-black text-[#171717] break-all">
                          {currentItem.credential ||
                            (isCert ? ui.verified : ui.officialAward)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Cell Kanan: Detail Lengkap Langsung di Dalam Cell */}
                  <div className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between bg-white">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                        <span className="px-2.5 py-1 rounded-md bg-[#FFF8E7] border border-[#171717] text-[10px] sm:text-xs font-bold text-[#171717] font-mono-pixel">
                          {currentItem.issuer || currentItem.organization}
                        </span>
                        {currentItem.program && (
                          <span className="px-2.5 py-1 rounded-md bg-[#FFE082] border border-[#171717] text-[10px] sm:text-xs font-black text-[#171717] font-mono-pixel">
                            {currentItem.program}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#171717] font-mono-pixel leading-snug mb-4">
                        {currentItem.title}
                      </h3>

                      <div className="p-4 rounded-xl bg-[#FFF8E7] border-2 border-[#171717] mb-5">
                        <span className="block text-[10px] font-mono-pixel font-black uppercase text-[#666666] mb-1.5">
                          {ui.summary}
                        </span>
                        <p className="text-xs sm:text-sm text-[#171717] font-mono-pixel leading-relaxed">
                          {itemDescription}
                        </p>
                      </div>

                      {currentItem.skills && currentItem.skills.length > 0 && (
                        <div>
                          <span className="block text-[10px] sm:text-xs font-mono-pixel font-black uppercase text-[#2C2C2C] mb-2">
                            {ui.skills}
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {currentItem.skills.map((skill, i) => (
                              <span
                                key={i}
                                className={`text-[10px] sm:text-xs px-3 py-1 rounded-lg ${
                                  SKILL_BADGE_COLORS[i % SKILL_BADGE_COLORS.length]
                                } text-[#171717] border-2 border-[#171717] font-bold font-mono-pixel shadow-[2px_2px_0_0_#171717]`}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-3 border-t-2 border-dashed border-[#171717] flex items-center justify-between text-[10px] sm:text-xs font-mono-pixel text-[#2C2C2C]">
                      <span className="font-bold">{ui.fullCellNote}</span>
                      <span>{ui.selectTabNote}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Tab Penanda Warna-Warni Terselip di Sela Ketebalan Halaman Kanan */}
          <div className="hidden lg:flex flex-col justify-evenly py-8 pl-2 z-10 shrink-0">
            {filteredItems.map((item, idx) => {
              const isSelected = idx === safeIndex
              const tabColor = PAGE_TAB_COLORS[idx % PAGE_TAB_COLORS.length]

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  title={`${item.title} (${item.year})`}
                  aria-label={`${item.title} (${item.year})`}
                  style={{
                    backgroundColor: tabColor,
                    transform: isSelected ? 'translateX(8px)' : 'translateX(0px)',
                  }}
                  className={`h-8 rounded-r-lg border-2 border-l-0 border-[#171717] shadow-[2px_2px_0_0_#171717] flex items-center justify-end pr-2 font-mono-pixel text-[10px] font-black text-[#171717] transition-transform duration-150 hover:translate-x-1.5 cursor-pointer focus:outline-none ${
                    isSelected
                      ? 'w-11 ring-2 ring-[#171717]/30'
                      : 'w-8 opacity-90 hover:opacity-100'
                  }`}
                >
                  <span>0{idx + 1}</span>
                </button>
              )
            })}
          </div>

          {/* Fallback di Layar Kecil / Tablet */}
          <div className="flex lg:hidden flex-wrap items-center gap-2 mt-4">
            {filteredItems.map((item, idx) => {
              const isSelected = idx === safeIndex
              const badgeColor = PAGE_TAB_COLORS[idx % PAGE_TAB_COLORS.length]

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  style={{ backgroundColor: isSelected ? badgeColor : '#FFFFFF' }}
                  className="px-3 py-1.5 rounded-lg border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] font-mono-pixel text-[10px] font-black text-[#171717] cursor-pointer"
                >
                  0{idx + 1} • {item.title}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Image Zoom Overlay dengan Tombol X */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setZoomedImage(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          >
            <button
              type="button"
              onClick={() => setZoomedImage(null)}
              aria-label={ui.closeZoom}
              className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[4px_4px_0_0_#171717] hover:bg-[#FFCACA] active:translate-x-[1px] active:translate-y-[1px] font-mono-pixel text-lg sm:text-xl font-black flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full h-full max-w-[96vw] max-h-[90vh] flex items-center justify-center"
            >
              <img
                src={zoomedImage.src}
                alt={zoomedImage.title}
                className="max-w-full max-h-full object-contain rounded-xl border-2 border-white/30 shadow-2xl bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}