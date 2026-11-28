'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

const CERTIFICATES_DATA = [
  {
    id: 1,
    title:
      'IT Full Stack Developer: Mastering Web Development Blending With Data Science',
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

const ACHIEVEMENTS_DATA = [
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

const BADGE_COLORS = [
  'bg-[#B8E0D2]',
  'bg-[#D6C6E1]',
  'bg-[#FFE082]',
  'bg-[#FFCACA]',
]

function resolveText(value, lang) {
  if (!value) return ''
  if (typeof value === 'string') return value
  return value[lang] || value.id || value.en || ''
}

export default function CertificateSection() {
  const { language, t } = useLanguage()
  const langKey = language === 'en' ? 'en' : 'id'

  const [activeFilter, setActiveFilter] = useState('all')
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomedImage, setZoomedImage] = useState(null)

  const allItems = useMemo(
    () => [...CERTIFICATES_DATA, ...ACHIEVEMENTS_DATA],
    []
  )

  const filteredItems = useMemo(
    () =>
      activeFilter === 'all'
        ? allItems
        : allItems.filter((item) => item.type === activeFilter),
    [activeFilter, allItems]
  )

  useEffect(() => {
    setActiveIndex(0)
  }, [activeFilter])

  useEffect(() => {
    if (!zoomedImage) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setZoomedImage(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [zoomedImage])

  const handlePrevItem = () => {
    setActiveIndex(
      (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
    )
  }

  const handleNextItem = () => {
    setActiveIndex((prev) => (prev + 1) % filteredItems.length)
  }

  const safeIndex = Math.min(activeIndex, Math.max(filteredItems.length - 1, 0))
  const currentItem = filteredItems[safeIndex] || allItems[0]
  const isCert = currentItem.type === 'certificate'
  const topBarBg = HEADER_COLORS[safeIndex % HEADER_COLORS.length]

  const ui = {
    badge: (
      t?.certificates?.title ||
      (langKey === 'en' ? 'CERTIFICATES' : 'SERTIFIKAT')
    ).toUpperCase(),
    title:
      t?.certificates?.title ||
      (langKey === 'en'
        ? 'Certificates & Achievements'
        : 'Sertifikat & Penghargaan'),
    subtitle:
      t?.certificates?.subtitle ||
      (langKey === 'en'
        ? 'Verified credentials and recognitions displayed directly inside each cell.'
        : 'Kredensial dan penghargaan dengan detail lengkap langsung di dalam cell.'),
    allFilter: t?.certificates?.all || (langKey === 'en' ? 'All' : 'Semua'),
    certFilter:
      t?.certificates?.certificates ||
      (langKey === 'en' ? 'Certificates' : 'Sertifikat'),
    achFilter:
      t?.certificates?.achievements ||
      (langKey === 'en' ? 'Achievements' : 'Penghargaan'),
    certLabel:
      t?.certificates?.certificate ||
      (langKey === 'en' ? 'Certificate' : 'Sertifikat'),
    achLabel:
      t?.certificates?.achievement ||
      (langKey === 'en' ? 'Achievement' : 'Penghargaan'),
    foundLabel:
      t?.certificates?.found || (langKey === 'en' ? 'items' : 'item'),
    itemFoundLabel:
      t?.certificates?.itemFound || (langKey === 'en' ? 'item' : 'item'),
    summary: langKey === 'en' ? 'Summary' : 'Ringkasan',
    skills: langKey === 'en' ? 'Competencies / Skills' : 'Kompetensi / Skill',
    category: langKey === 'en' ? 'Category' : 'Kategori',
    period: langKey === 'en' ? 'Period / Date' : 'Periode / Tanggal',
    credentialId: langKey === 'en' ? 'Credential ID' : 'Kredensial ID',
    status: langKey === 'en' ? 'Status' : 'Status',
    verified: langKey === 'en' ? 'Verified' : 'Terverifikasi',
    officialAward: langKey === 'en' ? 'Official Award' : 'Penghargaan Resmi',
    clickToZoom: langKey === 'en' ? 'Tap to Zoom' : 'Ketuk untuk Zoom',
    closeZoom: langKey === 'en' ? 'Close image zoom' : 'Tutup zoom gambar',
    fullCellNote:
      langKey === 'en' ? '✦ Full Details in Cell' : '✦ Detail Lengkap di Cell',
    selectTabNote:
      langKey === 'en'
        ? 'Use < > or page tabs to switch'
        : 'Gunakan < > atau tab halaman untuk pindah',
  }

  const itemCategory = resolveText(currentItem.category, langKey)
  const itemDescription = resolveText(currentItem.description, langKey)
  const itemPeriod = resolveText(
    currentItem.period || currentItem.date || currentItem.year,
    langKey
  )

  return (
    <section id="certificates" className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, margin: '-80px' }}
        className="text-center mb-6 sm:mb-10"
      >
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2">
          <div className="w-6 sm:w-10 h-0.5 bg-[#171717]"></div>
          <span className="px-2.5 py-0.5 bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] text-[10px] sm:text-xs font-mono-pixel font-bold tracking-wide">
            ✦ {ui.badge} ✦
          </span>
          <div className="w-6 sm:w-10 h-0.5 bg-[#171717]"></div>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-[#171717] tracking-tight font-mono-pixel">
          {ui.title}
        </h2>
        <p className="text-[#2C2C2C] text-xs sm:text-sm mt-2 sm:mt-3 font-mono-pixel max-w-2xl mx-auto">
          {ui.subtitle}
        </p>
      </motion.div>

      <div className="w-full max-w-6xl mx-auto">
        {/* Top Filter Tabs */}
        <div className="flex items-end justify-between gap-2 pl-1 sm:pl-6 pr-1">
          <div className="flex items-end gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-[2px]">
            {[
              { key: 'all', label: ui.allFilter, bg: 'bg-[#FFE082]' },
              { key: 'certificate', label: ui.certFilter, bg: 'bg-[#FFCACA]' },
              { key: 'achievement', label: ui.achFilter, bg: 'bg-[#B8E0D2]' },
            ].map((category) => {
              const isActive = activeFilter === category.key
              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => setActiveFilter(category.key)}
                  className={`
                    px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-t-xl text-xs sm:text-sm font-mono-pixel font-black
                    transition-all duration-150 flex items-center gap-1.5 shrink-0
                    border-2 border-b-0 border-[#171717] cursor-pointer
                    ${
                      isActive
                        ? `${category.bg} text-[#171717] translate-y-[2px] z-10 shadow-[2px_-2px_0_0_#171717] sm:shadow-[3px_-2px_0_0_#171717]`
                        : 'bg-white text-[#2C2C2C] hover:bg-[#FFF5E4] opacity-85 hover:opacity-100'
                    }
                  `}
                >
                  <span>{category.label}</span>
                  {isActive && <span className="text-[10px]">✦</span>}
                </button>
              )
            })}
          </div>

          <span className="hidden sm:inline-block mb-1.5 px-2.5 py-0.5 bg-white border-2 border-[#171717] rounded-md text-[10px] font-bold text-[#171717] font-mono-pixel shrink-0">
            {filteredItems.length}{' '}
            {filteredItems.length === 1 ? ui.itemFoundLabel : ui.foundLabel}
          </span>
        </div>

        {/* Buku Tebal Berlapis + Tab Penanda di Sela Halaman Kanan (Desktop lg+) */}
        <div className="relative flex flex-col lg:flex-row items-stretch">
          <div className="relative z-20 flex-1 w-full">
            <div className="hidden lg:block absolute top-1.5 bottom-1.5 -right-2.5 w-3 rounded-r-xl bg-[#FFFDF7] border-2 border-l-0 border-[#171717] pointer-events-none" />
            <div className="hidden lg:block absolute top-3 bottom-3 -right-4 w-2 rounded-r-xl bg-[#FFF8E7] border-2 border-l-0 border-[#171717] pointer-events-none" />

            <div className="relative bg-white rounded-2xl border-2 border-[#171717] shadow-[5px_5px_0_0_#171717] sm:shadow-[8px_8px_0_0_#171717] overflow-hidden">
              {/* Top Header dengan Tombol < dan > */}
              <div
                className={`px-3.5 sm:px-6 py-2.5 sm:py-3.5 border-b-2 border-[#171717] flex items-center justify-between gap-2 ${topBarBg}`}
              >
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <span className="px-2 py-0.5 bg-white border-2 border-[#171717] rounded-md text-[10px] sm:text-xs font-mono-pixel font-black text-[#171717] shrink-0">
                    0{safeIndex + 1}/0{filteredItems.length}
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono-pixel font-bold text-[#171717] truncate">
                    • {isCert ? ui.certLabel : ui.achLabel}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <span className="px-2 py-0.5 bg-[#FFE082] border-2 border-[#171717] rounded-md text-[10px] sm:text-xs font-mono-pixel font-black text-[#171717]">
                    {currentItem.year}
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={handlePrevItem}
                      aria-label="Previous certificate"
                      className="w-7 h-7 bg-white border-2 border-[#171717] rounded-lg font-mono-pixel font-black text-xs hover:bg-[#FFE082] active:translate-y-[1px] cursor-pointer"
                    >
                      &lt;
                    </button>
                    <button
                      type="button"
                      onClick={handleNextItem}
                      aria-label="Next certificate"
                      className="w-7 h-7 bg-white border-2 border-[#171717] rounded-lg font-mono-pixel font-black text-xs hover:bg-[#FFE082] active:translate-y-[1px] cursor-pointer"
                    >
                      &gt;
                    </button>
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-12"
                >
                  {/* Cell Kiri: Gambar Sertifikat / Penghargaan (Klik Zoom Fullscreen) */}
                  <div className="md:col-span-6 lg:col-span-7 p-3.5 sm:p-6 bg-[#FFFDF7] border-b-2 md:border-b-0 md:border-r-2 border-[#171717] flex flex-col justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        setZoomedImage({
                          src: currentItem.image,
                          title: currentItem.title,
                        })
                      }
                      title={ui.clickToZoom}
                      className="group relative w-full aspect-[4/3] max-h-[420px] rounded-xl overflow-hidden border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] sm:shadow-[4px_4px_0_0_#171717] bg-white p-1.5 sm:p-3 flex items-center justify-center cursor-zoom-in focus:outline-none"
                    >
                      <img
                        src={currentItem.image}
                        alt={currentItem.title}
                        className="w-full h-full object-contain rounded-lg group-hover:scale-[1.02] transition-transform duration-300"
                        loading="lazy"
                      />
                      <span className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] text-[10px] font-mono-pixel font-black">
                        🔍 {ui.clickToZoom}
                      </span>
                    </button>

                    <div className="mt-3 sm:mt-4 pt-3 border-t-2 border-dashed border-[#171717] grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px] font-mono-pixel">
                      <div className="p-2 rounded-lg bg-white border border-[#171717]">
                        <span className="block text-[#666666] font-bold text-[9px] uppercase">
                          {ui.category}
                        </span>
                        <span className="font-black text-[#171717]">
                          {itemCategory}
                        </span>
                      </div>

                      <div className="p-2 rounded-lg bg-white border border-[#171717]">
                        <span className="block text-[#666666] font-bold text-[9px] uppercase">
                          {ui.period}
                        </span>
                        <span className="font-black text-[#171717]">
                          {itemPeriod}
                        </span>
                      </div>

                      <div className="p-2 rounded-lg bg-white border border-[#171717]">
                        <span className="block text-[#666666] font-bold text-[9px] uppercase">
                          {currentItem.credential
                            ? ui.credentialId
                            : ui.status}
                        </span>
                        <span className="font-black text-[#171717] break-all">
                          {currentItem.credential ||
                            (isCert ? ui.verified : ui.officialAward)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Cell Kanan: Detail Lengkap Langsung di Cell */}
                  <div className="md:col-span-6 lg:col-span-5 p-4 sm:p-6 lg:p-7 flex flex-col justify-between bg-white">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 mb-2">
                        <span className="px-2 py-0.5 rounded-md bg-[#FFF8E7] border border-[#171717] text-[10px] sm:text-xs font-bold text-[#171717] font-mono-pixel">
                          {currentItem.issuer || currentItem.organization}
                        </span>
                        {currentItem.program && (
                          <span className="px-2 py-0.5 rounded-md bg-[#FFE082] border border-[#171717] text-[10px] sm:text-xs font-black text-[#171717] font-mono-pixel">
                            {currentItem.program}
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-2xl font-black text-[#171717] font-mono-pixel leading-snug mb-3 sm:mb-4">
                        {currentItem.title}
                      </h3>

                      <div className="p-3 sm:p-4 rounded-xl bg-[#FFF8E7] border-2 border-[#171717] mb-4">
                        <span className="block text-[10px] font-mono-pixel font-black uppercase text-[#666666] mb-1">
                          {ui.summary}
                        </span>
                        <p className="text-xs sm:text-sm text-[#171717] font-mono-pixel leading-relaxed">
                          {itemDescription}
                        </p>
                      </div>

                      {currentItem.skills && currentItem.skills.length > 0 && (
                        <div>
                          <span className="block text-[10px] sm:text-xs font-mono-pixel font-black uppercase text-[#2C2C2C] mb-1.5">
                            {ui.skills}
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {currentItem.skills.map((skill, i) => (
                              <span
                                key={i}
                                className={`text-[10px] sm:text-xs px-2.5 py-1 rounded-lg ${
                                  BADGE_COLORS[i % BADGE_COLORS.length]
                                } text-[#171717] border-2 border-[#171717] font-bold font-mono-pixel shadow-[2px_2px_0_0_#171717]`}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 pt-3 border-t-2 border-dashed border-[#171717] flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono-pixel text-[#2C2C2C]">
                      <span className="font-bold">{ui.fullCellNote}</span>
                      <span>{ui.selectTabNote}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Tab Penanda Warna-Warni di Sisi Kanan (Hanya Desktop lg+) */}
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
            className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          >
            <button
              type="button"
              onClick={() => setZoomedImage(null)}
              aria-label={ui.closeZoom}
              className="fixed top-3 right-3 sm:top-6 sm:right-6 z-[80] w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] hover:bg-[#FFCACA] active:translate-x-[1px] active:translate-y-[1px] font-mono-pixel text-base sm:text-xl font-black flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full h-full max-w-[96vw] max-h-[88vh] flex items-center justify-center"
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