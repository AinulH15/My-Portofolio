'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

const projectsData = [
  {
    id: 'medipulse',
    title: 'MediPulse',
    role: {
      id: 'Fullstack & UI/UX Designer',
      en: 'Fullstack & UI/UX Designer',
    },
    year: '2026',
    category: {
      id: 'Aplikasi Kesehatan',
      en: 'Health Web App',
    },
    description: {
      id: 'Platform pemantauan kesehatan dan manajemen jadwal konsultasi yang dirancang untuk memudahkan pencatatan kondisi pasien, riwayat pemeriksaan, dan akses cepat ke informasi layanan medis.',
      en: 'Health monitoring and consultation scheduling platform designed to streamline patient condition tracking, medical checkup history, and fast access to healthcare service info.',
    },
    techStack: ['Next.js', 'Tailwind CSS', 'React', 'MySQL'],
    liveUrl: '',
    repoUrl: '',
    gallery: [
      {
        id: 'mp-mockup-1',
        modeKey: 'mockup',
        label: { id: 'Mockup Utama', en: 'Main Mockup' },
        image: '/asset/project/medipulse-mockup-1.png',
      },
      {
        id: 'mp-mockup-2',
        modeKey: 'mockup',
        label: { id: 'Mockup Dashboard', en: 'Dashboard Mockup' },
        image: '/asset/project/medipulse-mockup-2.png',
      },
      {
        id: 'mp-wireframe-1',
        modeKey: 'wireframe',
        label: { id: 'Wireframe Alur', en: 'Flow Wireframe' },
        image: '/asset/project/medipulse-wireframe-1.png',
      },
      {
        id: 'mp-wireframe-2',
        modeKey: 'wireframe',
        label: { id: 'Wireframe Detail', en: 'Detail Wireframe' },
        image: '/asset/project/medipulse-wireframe-2.png',
      },
    ],
    toggles: [
      { key: 'mockup', label: { id: 'Mockup', en: 'Mockup' }, badge: 'bg-[#FFCACA]' },
      { key: 'wireframe', label: { id: 'Wireframe', en: 'Wireframe' }, badge: 'bg-[#B8E0D2]' },
    ],
  },
  {
    id: 'excelmate',
    title: 'ExcelMate',
    role: {
      id: 'Fullstack Developer',
      en: 'Fullstack Developer',
    },
    year: '2026',
    category: {
      id: 'Edukasi Interaktif',
      en: 'Interactive EdTech',
    },
    description: {
      id: 'Platform belajar Microsoft Excel berbasis web interaktif dengan simulasi spreadsheet tiruan, guided practice langkah demi langkah, dan kuis latihan rumus.',
      en: 'Interactive web-based Microsoft Excel learning platform featuring simulated spreadsheets, step-by-step guided practice, and formula quizzes.',
    },
    techStack: ['Next.js', 'Laravel', 'MySQL', 'Neo-Brutalism'],
    liveUrl: '',
    repoUrl: '',
    gallery: [
      {
        id: 'em-mockup-1',
        modeKey: 'mockup',
        label: { id: 'Simulasi Sheet', en: 'Sheet Simulation' },
        image: '/asset/project/excelmate-1.png',
      },
      {
        id: 'em-wireframe-1',
        modeKey: 'wireframe',
        label: { id: 'Struktur Halaman', en: 'Page Wireframe' },
        image: '/asset/project/excelmate-wireframe.png',
      },
    ],
    toggles: [
      { key: 'mockup', label: { id: 'Mockup', en: 'Mockup' }, badge: 'bg-[#FFE082]' },
      { key: 'wireframe', label: { id: 'Wireframe', en: 'Wireframe' }, badge: 'bg-[#D6C6E1]' },
    ],
  },
  {
    id: 'archive-system',
    title: 'Digital Archive System',
    role: {
      id: 'Backend & System Architect',
      en: 'Backend & System Architect',
    },
    year: '2025',
    category: {
      id: 'Sistem Informasi',
      en: 'Information System',
    },
    description: {
      id: 'Sistem manajemen arsip digital berbasis Clean Architecture untuk pengelolaan bundel, lemari, rak, peminjaman, dan pencarian dokumen secara terstruktur.',
      en: 'Clean Architecture digital archive management system for managing bundles, cabinets, racks, borrowing records, and structured document lookup.',
    },
    techStack: ['Java', 'Spring Boot', 'Clean Architecture', 'MySQL'],
    liveUrl: '',
    repoUrl: '',
    gallery: [
      {
        id: 'ar-mockup-1',
        modeKey: 'mockup',
        label: { id: 'Tampilan Sistem', en: 'System View' },
        image: '/asset/project/archive-1.png',
      },
      {
        id: 'ar-wireframe-1',
        modeKey: 'wireframe',
        label: { id: 'Skema Alur', en: 'Flow Schema' },
        image: '/asset/project/archive-wireframe.png',
      },
    ],
    toggles: [
      { key: 'mockup', label: { id: 'Mockup', en: 'Mockup' }, badge: 'bg-[#B8E0D2]' },
      { key: 'wireframe', label: { id: 'Wireframe', en: 'Wireframe' }, badge: 'bg-[#FFE082]' },
    ],
  },
]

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

export default function HomePage() {
  const langContext = useLanguage()
  const { t } = langContext || {}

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
        projectBadge: 'PROJECTS',
        projectTitle: t?.projects?.title || 'Projects',
        projectSubtitle:
          t?.projects?.subtitle ||
          'Selected works with full details and toggles directly inside each cell.',
        projectPrefix: 'PROJECT',
        viewMode: 'View Mode',
        description: 'Description',
        techStack: 'Tech Stack',
        liveDemo: 'Live Demo',
        repository: 'Repository',
        thumbnailsHint: 'Click thumbnail below or <> to switch image',

        certBadge: (t?.certificates?.title || 'CERTIFICATES').toUpperCase(),
        certTitle: t?.certificates?.title || 'Certificates & Achievements',
        certSubtitle:
          t?.certificates?.subtitle ||
          'Verified credentials and recognitions with full details inside each cell.',
        allFilter: t?.certificates?.all || 'All',
        certFilter: t?.certificates?.certificates || 'Certificates',
        achFilter: t?.certificates?.achievements || 'Achievements',
        certificateLabel: t?.certificates?.certificate || 'Certificate',
        achievementLabel: t?.certificates?.achievement || 'Achievement',
        foundLabel: t?.certificates?.found || 'items',
        itemFoundLabel: t?.certificates?.itemFound || 'item',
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
      projectBadge: 'PROYEK',
      projectTitle: t?.projects?.title || 'Proyek',
      projectSubtitle:
        t?.projects?.subtitle ||
        'Kumpulan proyek dengan detail lengkap dan toggle langsung di dalam cell.',
      projectPrefix: 'PROYEK',
      viewMode: 'Mode Tampilan',
      description: 'Deskripsi',
      techStack: 'Teknologi',
      liveDemo: 'Kunjungi Website',
      repository: 'Kode Sumber',
      thumbnailsHint: 'Klik siluet gambar di bawah atau <> untuk ganti tampilan',

      certBadge: (t?.certificates?.title || 'SERTIFIKAT').toUpperCase(),
      certTitle: t?.certificates?.title || 'Sertifikat & Penghargaan',
      certSubtitle:
        t?.certificates?.subtitle ||
        'Kredensial dan penghargaan dengan detail lengkap langsung di dalam cell.',
      allFilter: t?.certificates?.all || 'Semua',
      certFilter: t?.certificates?.certificates || 'Sertifikat',
      achFilter: t?.certificates?.achievements || 'Penghargaan',
      certificateLabel: t?.certificates?.certificate || 'Sertifikat',
      achievementLabel: t?.certificates?.achievement || 'Penghargaan',
      foundLabel: t?.certificates?.found || 'item',
      itemFoundLabel: t?.certificates?.itemFound || 'item',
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
  }, [activeLang, t])

  // State Proyek (tanpa popup)
  const [projectIndex, setProjectIndex] = useState(0)
  const [imageIndex, setImageIndex] = useState(0)
  const [activeToggleKey, setActiveToggleKey] = useState('mockup')

  const currentProject = projectsData[projectIndex] || projectsData[0]
  const gallery = currentProject.gallery || []
  const safeImageIndex = Math.min(imageIndex, Math.max(gallery.length - 1, 0))
  const currentMedia = gallery[safeImageIndex] || gallery[0]

  useEffect(() => {
    setImageIndex(0)
    const firstToggle = currentProject.toggles?.[0]?.key || 'mockup'
    setActiveToggleKey(firstToggle)
  }, [projectIndex, currentProject])

  const handleSelectToggle = (toggleKey) => {
    setActiveToggleKey(toggleKey)
    const matchedIdx = gallery.findIndex((item) => item.modeKey === toggleKey)
    if (matchedIdx !== -1) {
      setImageIndex(matchedIdx)
    }
  }

  const handleSelectImage = (nextIdx) => {
    if (!gallery.length) return
    const normalizedIdx = (nextIdx + gallery.length) % gallery.length
    setImageIndex(normalizedIdx)
    const targetMode = gallery[normalizedIdx]?.modeKey
    if (targetMode) {
      setActiveToggleKey(targetMode)
    }
  }

  // State Sertifikat & Penghargaan (tanpa popup detail, zoom gambar penuh dengan tombol X)
  const [certFilter, setCertFilter] = useState('all')
  const [certActiveIndex, setCertActiveIndex] = useState(0)
  const [zoomedImage, setZoomedImage] = useState(null)

  const allCertItems = useMemo(
    () => [...certificatesData, ...achievementsData],
    []
  )

  const filteredCertItems = useMemo(
    () =>
      certFilter === 'all'
        ? allCertItems
        : allCertItems.filter((item) => item.type === certFilter),
    [certFilter, allCertItems]
  )

  useEffect(() => {
    setCertActiveIndex(0)
  }, [certFilter])

  useEffect(() => {
    if (!zoomedImage) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setZoomedImage(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [zoomedImage])

  const safeCertIndex = Math.min(
    certActiveIndex,
    Math.max(filteredCertItems.length - 1, 0)
  )
  const currentCertItem = filteredCertItems[safeCertIndex] || allCertItems[0]
  const isCert = currentCertItem.type === 'certificate'
  const certTopBarBg = HEADER_COLORS[safeCertIndex % HEADER_COLORS.length]

  const certCategory = resolveText(currentCertItem.category, activeLang)
  const certDescription = resolveText(currentCertItem.description, activeLang)
  const certPeriod = resolveText(
    currentCertItem.period || currentCertItem.date || currentCertItem.year,
    activeLang
  )

  return (
    <main className="min-h-screen bg-[#FFFDF7] text-[#171717] py-10 sm:py-14">
      {/* ==================== SECTION PROYEK ==================== */}
      <section id="projects" className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-8 md:mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-8 md:w-10 h-0.5 bg-[#171717]"></div>
            <span className="px-2.5 py-0.5 bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] text-[10px] md:text-xs font-mono-pixel font-bold tracking-wide">
              ✦ {ui.projectBadge} ✦
            </span>
            <div className="w-8 md:w-10 h-0.5 bg-[#171717]"></div>
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-[#171717] tracking-tight font-mono-pixel">
            {ui.projectTitle}
          </h2>
          <p className="text-[#2C2C2C] text-sm mt-3 font-mono-pixel">
            {ui.projectSubtitle}
          </p>
        </motion.div>

        <div className="w-full max-w-[1440px] mx-auto px-2 sm:px-4">
          {/* Tab Pemilih Proyek */}
          <div className="flex flex-wrap items-end justify-between gap-2 pl-2 sm:pl-4 pr-2">
            <div className="flex flex-wrap items-end gap-2">
              {projectsData.map((proj, idx) => {
                const isSelected = idx === projectIndex
                const tabBg = HEADER_COLORS[idx % HEADER_COLORS.length]
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setProjectIndex(idx)}
                    className={`
                      px-4 py-2 rounded-t-xl text-xs md:text-sm font-mono-pixel font-black
                      transition-all duration-150 flex items-center gap-1.5
                      border-2 border-b-0 border-[#171717] cursor-pointer
                      ${
                        isSelected
                          ? `${tabBg} text-[#171717] translate-y-[2px] z-10 shadow-[3px_-2px_0_0_#171717]`
                          : 'bg-white text-[#2C2C2C] hover:bg-[#FFF5E4] opacity-85 hover:opacity-100'
                      }
                    `}
                  >
                    <span>
                      0{idx + 1}. {proj.title}
                    </span>
                    {isSelected && <span className="text-xs">✦</span>}
                  </button>
                )
              })}
            </div>

            <span className="mb-1.5 px-2.5 py-0.5 bg-white border-2 border-[#171717] rounded-md text-[10px] font-bold text-[#171717] font-mono-pixel">
              {projectIndex + 1} / {projectsData.length}
            </span>
          </div>

          {/* Kartu Utama Proyek */}
          <div className="relative bg-white rounded-2xl border-2 border-[#171717] shadow-[8px_8px_0_0_#171717] overflow-hidden">
            <div
              className={`px-4 sm:px-7 py-3.5 border-b-2 border-[#171717] flex flex-wrap items-center justify-between gap-2 ${
                HEADER_COLORS[projectIndex % HEADER_COLORS.length]
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 bg-white border-2 border-[#171717] rounded-md text-[10px] sm:text-xs font-mono-pixel font-black text-[#171717]">
                  {ui.projectPrefix} 0{projectIndex + 1}
                </span>
                <span className="text-xs sm:text-sm font-mono-pixel font-bold text-[#171717]">
                  • {resolveText(currentProject.category, activeLang)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-[#FFF8E7] border-2 border-[#171717] rounded-md text-[10px] sm:text-xs font-mono-pixel font-black text-[#171717]">
                  {currentProject.year}
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setProjectIndex(
                        (prev) =>
                          (prev - 1 + projectsData.length) % projectsData.length
                      )
                    }
                    aria-label="Previous project"
                    className="w-8 h-8 bg-white border-2 border-[#171717] rounded-lg font-mono-pixel font-black text-xs hover:bg-[#FFE082] active:translate-y-[1px] cursor-pointer"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setProjectIndex((prev) => (prev + 1) % projectsData.length)
                    }
                    aria-label="Next project"
                    className="w-8 h-8 bg-white border-2 border-[#171717] rounded-lg font-mono-pixel font-black text-xs hover:bg-[#FFE082] active:translate-y-[1px] cursor-pointer"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]"
              >
                {/* Cell Kiri: Gambar Utama + Tombol <> + Siluet Thumbnail di Bawah */}
                <div className="lg:col-span-7 p-5 sm:p-7 bg-[#FFFDF7] border-b-2 lg:border-b-0 lg:border-r-2 border-[#171717] flex flex-col justify-between">
                  <div>
                    <div className="relative w-full h-[300px] sm:h-[380px] rounded-xl overflow-hidden border-2 border-[#171717] shadow-[5px_5px_0_0_#171717] bg-[#FFF8E7] flex items-center justify-center">
                      {currentMedia && (
                        <img
                          src={currentMedia.image}
                          alt={`${currentProject.title} - ${resolveText(
                            currentMedia.label,
                            activeLang
                          )}`}
                          className="w-full h-full object-contain bg-white p-2"
                          loading="lazy"
                        />
                      )}

                      {gallery.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleSelectImage(safeImageIndex - 1)}
                            aria-label="Previous image"
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/95 hover:bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] font-mono-pixel font-black text-base flex items-center justify-center cursor-pointer transition-colors"
                          >
                            &lt;
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSelectImage(safeImageIndex + 1)}
                            aria-label="Next image"
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/95 hover:bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] font-mono-pixel font-black text-base flex items-center justify-center cursor-pointer transition-colors"
                          >
                            &gt;
                          </button>
                        </>
                      )}

                      {currentMedia && (
                        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] text-[10px] sm:text-xs font-mono-pixel font-black text-[#171717]">
                          {resolveText(currentMedia.label, activeLang)} (
                          {safeImageIndex + 1}/{gallery.length})
                        </span>
                      )}
                    </div>

                    {/* Deretan Siluet / Thumbnail Gambar di Bawah */}
                    {gallery.length > 0 && (
                      <div className="mt-4">
                        <div className="mb-2 text-[10px] font-mono-pixel font-bold text-[#2C2C2C]">
                          {ui.thumbnailsHint}
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          {gallery.map((thumb, idx) => {
                            const isCurrentThumb = idx === safeImageIndex
                            return (
                              <button
                                key={thumb.id || idx}
                                type="button"
                                onClick={() => handleSelectImage(idx)}
                                title={resolveText(thumb.label, activeLang)}
                                className={`relative w-20 h-14 sm:w-24 sm:h-16 rounded-lg overflow-hidden border-2 border-[#171717] transition-all cursor-pointer shrink-0 ${
                                  isCurrentThumb
                                    ? 'ring-2 ring-[#171717] shadow-[3px_3px_0_0_#171717] -translate-y-0.5 bg-white'
                                    : 'opacity-55 hover:opacity-90 bg-[#FFF8E7]'
                                }`}
                              >
                                <img
                                  src={thumb.image}
                                  alt={resolveText(thumb.label, activeLang)}
                                  className="w-full h-full object-cover"
                                  loading="lazy"
                                />
                                <span
                                  className={`absolute bottom-0 inset-x-0 px-1 py-0.5 text-[8px] font-mono-pixel font-black truncate border-t border-[#171717] ${
                                    isCurrentThumb
                                      ? 'bg-[#FFE082] text-[#171717]'
                                      : 'bg-white/90 text-[#2C2C2C]'
                                  }`}
                                >
                                  {resolveText(thumb.label, activeLang)}
                                </span>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Cell Kanan: Detail Proyek + Toggle di Dalam Cell */}
                <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between bg-white">
                  <div className="space-y-4">
                    <div>
                      <span className="inline-block px-2.5 py-1 rounded-md bg-[#FFF8E7] border border-[#171717] text-[10px] sm:text-xs font-bold text-[#171717] font-mono-pixel mb-2">
                        {resolveText(currentProject.role, activeLang)}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-[#171717] font-mono-pixel leading-tight">
                        {currentProject.title}
                      </h3>
                    </div>

                    {currentProject.toggles && currentProject.toggles.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-[#FFFDF7] border-2 border-[#171717]">
                        <span className="block text-[10px] font-mono-pixel font-black uppercase text-[#666666] mb-2">
                          {ui.viewMode}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {currentProject.toggles.map((tg) => {
                            const isToggleActive = activeToggleKey === tg.key
                            return (
                              <button
                                key={tg.key}
                                type="button"
                                onClick={() => handleSelectToggle(tg.key)}
                                className={`px-3.5 py-1.5 rounded-lg border-2 border-[#171717] font-mono-pixel text-xs font-black transition-all cursor-pointer ${
                                  isToggleActive
                                    ? `${tg.badge || 'bg-[#FFE082]'} text-[#171717] shadow-[3px_3px_0_0_#171717] -translate-y-0.5`
                                    : 'bg-white text-[#2C2C2C] hover:bg-[#FFF8E7]'
                                }`}
                              >
                                {resolveText(tg.label, activeLang)}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    <div className="p-4 rounded-xl bg-[#FFF8E7] border-2 border-[#171717]">
                      <span className="block text-[10px] font-mono-pixel font-black uppercase text-[#666666] mb-1">
                        {ui.description}
                      </span>
                      <p className="text-xs sm:text-sm text-[#171717] font-mono-pixel leading-relaxed">
                        {resolveText(currentProject.description, activeLang)}
                      </p>
                    </div>

                    {currentProject.techStack && currentProject.techStack.length > 0 && (
                      <div>
                        <span className="block text-[10px] font-mono-pixel font-black uppercase text-[#2C2C2C] mb-2">
                          {ui.techStack}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {currentProject.techStack.map((tech, i) => (
                            <span
                              key={i}
                              className={`text-[10px] sm:text-xs px-3 py-1 rounded-lg ${
                                BADGE_COLORS[i % BADGE_COLORS.length]
                              } text-[#171717] border-2 border-[#171717] font-bold font-mono-pixel shadow-[2px_2px_0_0_#171717]`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {(currentProject.liveUrl || currentProject.repoUrl) && (
                    <div className="mt-6 pt-4 border-t-2 border-dashed border-[#171717] flex flex-wrap items-center gap-3">
                      {currentProject.liveUrl && (
                        <a
                          href={currentProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B8E0D2] text-[#171717] border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] hover:bg-[#FFE082] transition-all text-xs font-mono-pixel font-black"
                        >
                          <span>{ui.liveDemo}</span>
                          <span>↗</span>
                        </a>
                      )}
                      {currentProject.repoUrl && (
                        <a
                          href={currentProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#171717] border-2 border-[#171717] shadow-[3px_3px_0_0_#171717] hover:bg-[#FFF8E7] transition-all text-xs font-mono-pixel font-black"
                        >
                          <span>{ui.repository}</span>
                          <span>↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ==================== SECTION SERTIFIKAT & PENGHARGAAN ==================== */}
      <section id="certificates" className="mt-16 md:mt-24 w-full">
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
              ✦ {ui.certBadge} ✦
            </span>
            <div className="w-8 md:w-10 h-0.5 bg-[#171717]"></div>
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-[#171717] tracking-tight font-mono-pixel">
            {ui.certTitle}
          </h2>
          <p className="text-[#2C2C2C] text-sm mt-3 font-mono-pixel">
            {ui.certSubtitle}
          </p>
        </motion.div>

        <div className="w-full max-w-[1440px] mx-auto px-2 sm:px-4">
          {/* Top Filter Tabs */}
          <div className="flex flex-wrap items-end justify-between gap-2 pl-2 sm:pl-6 pr-2">
            <div className="flex flex-wrap items-end gap-2">
              {[
                { key: 'all', label: ui.allFilter, bg: 'bg-[#FFE082]' },
                { key: 'certificate', label: ui.certFilter, bg: 'bg-[#FFCACA]' },
                { key: 'achievement', label: ui.achFilter, bg: 'bg-[#B8E0D2]' },
              ].map((category) => {
                const isActive = certFilter === category.key
                return (
                  <button
                    key={category.key}
                    type="button"
                    onClick={() => setCertFilter(category.key)}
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
              {filteredCertItems.length}{' '}
              {filteredCertItems.length === 1
                ? ui.itemFoundLabel
                : ui.foundLabel}
            </span>
          </div>

          {/* Buku Tebal Berlapis + Tab Penanda di Sela Halaman Kanan */}
          <div className="relative flex flex-col lg:flex-row items-stretch">
            <div className="relative z-20 flex-1 w-full">
              <div className="hidden sm:block absolute top-1.5 bottom-1.5 -right-2.5 w-3 rounded-r-xl bg-[#FFFDF7] border-2 border-l-0 border-[#171717] pointer-events-none" />
              <div className="hidden sm:block absolute top-3 bottom-3 -right-4 w-2 rounded-r-xl bg-[#FFF8E7] border-2 border-l-0 border-[#171717] pointer-events-none" />

              <div className="relative bg-white rounded-2xl border-2 border-[#171717] shadow-[8px_8px_0_0_#171717] overflow-hidden">
                <div
                  className={`px-4 sm:px-7 py-3.5 border-b-2 border-[#171717] flex flex-wrap items-center justify-between gap-2 ${certTopBarBg}`}
                >
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-white border-2 border-[#171717] rounded-md text-[10px] sm:text-xs font-mono-pixel font-black text-[#171717]">
                      ITEM 0{safeCertIndex + 1} / 0{filteredCertItems.length}
                    </span>
                    <span className="text-xs sm:text-sm font-mono-pixel font-bold text-[#171717]">
                      • {isCert ? ui.certificateLabel : ui.achievementLabel}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-[#FFE082] border-2 border-[#171717] rounded-md text-[10px] sm:text-xs font-mono-pixel font-black text-[#171717]">
                      {currentCertItem.year}
                    </span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setCertActiveIndex(
                            (prev) =>
                              (prev - 1 + filteredCertItems.length) %
                              filteredCertItems.length
                          )
                        }
                        aria-label="Previous certificate"
                        className="w-8 h-8 bg-white border-2 border-[#171717] rounded-lg font-mono-pixel font-black text-xs hover:bg-[#FFE082] active:translate-y-[1px] cursor-pointer"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCertActiveIndex(
                            (prev) => (prev + 1) % filteredCertItems.length
                          )
                        }
                        aria-label="Next certificate"
                        className="w-8 h-8 bg-white border-2 border-[#171717] rounded-lg font-mono-pixel font-black text-xs hover:bg-[#FFE082] active:translate-y-[1px] cursor-pointer"
                      >
                        →
                      </button>
                    </div>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentCertItem.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]"
                  >
                    {/* Cell Kiri: Gambar Sertifikat / Penghargaan (Klik Zoom Fullscreen) */}
                    <div className="lg:col-span-7 p-5 sm:p-8 bg-[#FFFDF7] border-b-2 lg:border-b-0 lg:border-r-2 border-[#171717] flex flex-col justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          setZoomedImage({
                            src: currentCertItem.image,
                            title: currentCertItem.title,
                          })
                        }
                        title={ui.clickToZoom}
                        className="group relative w-full min-h-[320px] sm:min-h-[420px] flex-1 rounded-xl overflow-hidden border-2 border-[#171717] shadow-[5px_5px_0_0_#171717] bg-white p-2 sm:p-4 flex items-center justify-center cursor-zoom-in focus:outline-none"
                      >
                        <img
                          src={currentCertItem.image}
                          alt={currentCertItem.title}
                          className="w-full h-full max-h-[560px] object-contain rounded-lg group-hover:scale-[1.02] transition-transform duration-300"
                          loading="lazy"
                        />
                        <span className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-[#FFE082] text-[#171717] border-2 border-[#171717] shadow-[2px_2px_0_0_#171717] text-[10px] sm:text-xs font-mono-pixel font-black">
                          🔍 {ui.clickToZoom}
                        </span>
                      </button>

                      <div className="mt-4 pt-3 border-t-2 border-dashed border-[#171717] grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[10px] sm:text-xs font-mono-pixel">
                        <div className="p-2.5 rounded-lg bg-white border border-[#171717]">
                          <span className="block text-[#666666] font-bold text-[10px] uppercase">
                            {ui.category}
                          </span>
                          <span className="font-black text-[#171717]">
                            {certCategory}
                          </span>
                        </div>

                        <div className="p-2.5 rounded-lg bg-white border border-[#171717]">
                          <span className="block text-[#666666] font-bold text-[10px] uppercase">
                            {ui.period}
                          </span>
                          <span className="font-black text-[#171717]">
                            {certPeriod}
                          </span>
                        </div>

                        <div className="p-2.5 rounded-lg bg-white border border-[#171717]">
                          <span className="block text-[#666666] font-bold text-[10px] uppercase">
                            {currentCertItem.credential
                              ? ui.credentialId
                              : ui.status}
                          </span>
                          <span className="font-black text-[#171717] break-all">
                            {currentCertItem.credential ||
                              (isCert ? ui.verified : ui.officialAward)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Cell Kanan: Detail Lengkap Langsung di Cell */}
                    <div className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between bg-white">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                          <span className="px-2.5 py-1 rounded-md bg-[#FFF8E7] border border-[#171717] text-[10px] sm:text-xs font-bold text-[#171717] font-mono-pixel">
                            {currentCertItem.issuer || currentCertItem.organization}
                          </span>
                          {currentCertItem.program && (
                            <span className="px-2.5 py-1 rounded-md bg-[#FFE082] border border-[#171717] text-[10px] sm:text-xs font-black text-[#171717] font-mono-pixel">
                              {currentCertItem.program}
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#171717] font-mono-pixel leading-snug mb-4">
                          {currentCertItem.title}
                        </h3>

                        <div className="p-4 rounded-xl bg-[#FFF8E7] border-2 border-[#171717] mb-5">
                          <span className="block text-[10px] font-mono-pixel font-black uppercase text-[#666666] mb-1.5">
                            {ui.summary}
                          </span>
                          <p className="text-xs sm:text-sm text-[#171717] font-mono-pixel leading-relaxed">
                            {certDescription}
                          </p>
                        </div>

                        {currentCertItem.skills &&
                          currentCertItem.skills.length > 0 && (
                            <div>
                              <span className="block text-[10px] sm:text-xs font-mono-pixel font-black uppercase text-[#2C2C2C] mb-2">
                                {ui.skills}
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {currentCertItem.skills.map((skill, i) => (
                                  <span
                                    key={i}
                                    className={`text-[10px] sm:text-xs px-3 py-1 rounded-lg ${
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
              {filteredCertItems.map((item, idx) => {
                const isSelected = idx === safeCertIndex
                const tabColor = PAGE_TAB_COLORS[idx % PAGE_TAB_COLORS.length]

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCertActiveIndex(idx)}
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
              {filteredCertItems.map((item, idx) => {
                const isSelected = idx === safeCertIndex
                const badgeColor = PAGE_TAB_COLORS[idx % PAGE_TAB_COLORS.length]

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCertActiveIndex(idx)}
                    style={{
                      backgroundColor: isSelected ? badgeColor : '#FFFFFF',
                    }}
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
    </main>
  )
}