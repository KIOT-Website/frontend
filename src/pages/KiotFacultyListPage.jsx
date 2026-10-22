import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  X, 
  ArrowRight
} from 'lucide-react'
import SEO from '../components/Common/SEO'

// Campus Background
import campusHeroImg from '../assets/main/campus .webp'

// Department Faculty PDFs
import mechPdf from '../assets/faculty list pdf/MECH_Faculty.pdf'
import ecePdf from '../assets/faculty list pdf/ECE_Faculty.pdf'
import eeePdf from '../assets/faculty list pdf/EEE_Faculty.pdf'
import csePdf from '../assets/faculty list pdf/CSE_Faculty.pdf'
import civilPdf from '../assets/faculty list pdf/CIVIL_Faculty.pdf'
import ecxPdf from '../assets/faculty list pdf/ECX_Faculty.pdf'
import itPdf from '../assets/faculty list pdf/IT_Faculty.pdf'
import csbsPdf from '../assets/faculty list pdf/CSBS_Faculty.pdf'
import aidsPdf from '../assets/faculty list pdf/AIDS_Faculty.pdf'
import mcaPdf from '../assets/faculty list pdf/MCA_Faculty.pdf'
import mbaPdf from '../assets/faculty list pdf/MBA_Faculty.pdf'
import mbaievPdf from '../assets/faculty list pdf/MBAIEV_Faculty.pdf'
import shPdf from '../assets/faculty list pdf/SH_Faculty.pdf'

// Full department names only (no brackets, no abbreviations, no ellipses)
const FACULTY_DOCUMENTS = [
  {
    id: '01',
    order: 1,
    title: 'Department of Mechanical Engineering',
    pdfUrl: mechPdf,
    publicUrl: '/faculty-pdfs/MECH_Faculty.pdf'
  },
  {
    id: '02',
    order: 2,
    title: 'Department of Electronics and Communication Engineering',
    pdfUrl: ecePdf,
    publicUrl: '/faculty-pdfs/ECE_Faculty.pdf'
  },
  {
    id: '03',
    order: 3,
    title: 'Department of Electrical and Electronics Engineering',
    pdfUrl: eeePdf,
    publicUrl: '/faculty-pdfs/EEE_Faculty.pdf'
  },
  {
    id: '04',
    order: 4,
    title: 'Department of Computer Science and Engineering',
    pdfUrl: csePdf,
    publicUrl: '/faculty-pdfs/CSE_Faculty.pdf'
  },
  {
    id: '05',
    order: 5,
    title: 'Department of Civil Engineering',
    pdfUrl: civilPdf,
    publicUrl: '/faculty-pdfs/CIVIL_Faculty.pdf'
  },
  {
    id: '06',
    order: 6,
    title: 'Department of Electronics and Computer Engineering',
    pdfUrl: ecxPdf,
    publicUrl: '/faculty-pdfs/ECX_Faculty.pdf'
  },
  {
    id: '07',
    order: 7,
    title: 'Department of Information Technology',
    pdfUrl: itPdf,
    publicUrl: '/faculty-pdfs/IT_Faculty.pdf'
  },
  {
    id: '08',
    order: 8,
    title: 'Department of Computer Science and Business Systems',
    pdfUrl: csbsPdf,
    publicUrl: '/faculty-pdfs/CSBS_Faculty.pdf'
  },
  {
    id: '09',
    order: 9,
    title: 'Department of Artificial Intelligence and Data Science',
    pdfUrl: aidsPdf,
    publicUrl: '/faculty-pdfs/AIDS_Faculty.pdf'
  },
  {
    id: '10',
    order: 10,
    title: 'Master of Computer Applications',
    pdfUrl: mcaPdf,
    publicUrl: '/faculty-pdfs/MCA_Faculty.pdf'
  },
  {
    id: '11',
    order: 11,
    title: 'Master of Business Administration',
    pdfUrl: mbaPdf,
    publicUrl: '/faculty-pdfs/MBA_Faculty.pdf'
  },
  {
    id: '12',
    order: 12,
    title: 'Master of Business Administration - Innovation, Entrepreneurship and Venture Development',
    pdfUrl: mbaievPdf,
    publicUrl: '/faculty-pdfs/MBAIEV_Faculty.pdf'
  },
  {
    id: '13',
    order: 13,
    title: 'Department of Science and Humanities',
    pdfUrl: shPdf,
    publicUrl: '/faculty-pdfs/SH_Faculty.pdf'
  }
]

export default function KiotFacultyListPage() {
  const [searchQuery, setSearchQuery] = useState('')

  // Filtered documents by search query only
  const filteredDocs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return FACULTY_DOCUMENTS

    return FACULTY_DOCUMENTS.filter(doc => (
      doc.title.toLowerCase().includes(query)
    ))
  }, [searchQuery])

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-graphik selection:bg-[#ffc107]/20 relative overflow-x-hidden">
      <SEO 
        title="KIOT Faculty List | Knowledge Institute of Technology Salem"
        description="Distinguished faculty members, professors, and mentors guiding students towards academic and research excellence across all disciplines at Knowledge Institute of Technology."
        keywords="KIOT Faculty List, Knowledge Institute of Technology Faculty, Salem Engineering College Professors, KIOT Teachers, Faculty PDF"
        breadcrumbs={[
          { name: 'About Us', url: '/about/about-us' },
          { name: 'KIOT Faculty List', url: '/about-us/kiot-faculty-list/' }
        ]}
      />

      {/* ───────────────────────────────────────────────────────────
          1. HERO SECTION WITH CAMPUS BG & PRECISE WAVE RIBBONS
      ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white pt-10 pb-20 sm:pb-28 md:pt-14 md:pb-36 shadow-xs">
        {/* Background Campus Photo with Fade Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={campusHeroImg} 
            alt="KIOT Campus" 
            className="w-full h-full object-cover object-center opacity-30 md:opacity-28 filter blur-[0.2px]"
          />
          {/* Radial soft wash over photo for crisp text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/85 to-transparent" />
        </div>

        {/* Hero Content (Centered) */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            {/* Title: KIOT in Navy, Faculty List in Radiant Amber/Gold */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-bold font-graphik text-[#224292] tracking-tight leading-tight mb-4">
              KIOT <span className="text-[#f59e0b]">Faculty List</span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-700 text-xs sm:text-sm md:text-base leading-relaxed font-normal max-w-2xl mx-auto">
              Distinguished faculty members, professors, and mentors guiding students towards academic and research excellence across all disciplines at Knowledge Institute of Technology.
            </p>
          </motion.div>
        </div>

        {/* Signature Curved Waves matching reference design */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
          <svg 
            viewBox="0 0 1440 220" 
            fill="none" 
            preserveAspectRatio="none" 
            className="w-full h-24 sm:h-32 md:h-44 block"
          >
            {/* Right Side Royal Navy Wave Swoop */}
            <path 
              d="M740,220 C960,210 1200,155 1450,55 L1450,220 Z" 
              fill="#224292" 
            />

            {/* Left Side Royal Navy Wave Under-layer */}
            <path 
              d="M-20,105 C200,155 450,205 740,220 L-20,220 Z" 
              fill="#224292" 
            />

            {/* Left Side Golden Yellow Wave Ribbon */}
            <path 
              d="M-20,80 C200,132 440,188 680,215 C440,195 200,145 -20,102 Z" 
              fill="#ffc107" 
            />
            <path 
              d="M-20,95 C190,142 430,194 660,215 C430,200 190,150 -20,112 Z" 
              fill="#f59e0b" 
              opacity="0.85" 
            />
          </svg>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          2. SEARCH ONLY SECTION (NO CATEGORY PILLS, NO SORT DROPDOWN)
      ─────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 relative z-20">
        {/* Search Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-4 shadow-sm mb-6 flex items-center justify-between gap-3">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search faculty documents by department full name..."
              className="w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm bg-slate-50 hover:bg-slate-50/80 focus:bg-white rounded-xl border border-slate-200/80 focus:border-[#224292] focus:ring-2 focus:ring-[#224292]/10 transition-all outline-none text-slate-800 placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Reset Search Button when search is active */}
        {searchQuery && (
          <div className="flex items-center justify-end mb-4 px-1">
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-[#224292] hover:text-[#19326e] font-semibold flex items-center gap-1 cursor-pointer"
            >
              Reset search
            </button>
          </div>
        )}

        {/* ───────────────────────────────────────────────────────────
            3. PDF DOCUMENTS GRID
            - Full Department Names only (NO brackets, NO ellipsis / "...")
            - No 01/02 number count badge
            - No "Faculty details" subtitle
            - No top right department badge
            - No file size & date
            - Buttons:
                Blue button has vibrant WHITE text
                Alternating yellow button has institutional BLUE text
        ─────────────────────────────────────────────────────────── */}
        {filteredDocs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            <AnimatePresence>
              {filteredDocs.map((doc, index) => {
                const pdfHref = doc.pdfUrl || doc.publicUrl
                return (
                  <motion.a
                    key={doc.id}
                    href={pdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: index * 0.03 }}
                    className="group bg-white rounded-xl border border-slate-200/80 p-5 sm:p-6 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 relative overflow-hidden cursor-pointer"
                  >
                    {/* Tiny Diagonal Yellow Corner Fold Accent */}
                    <div className="absolute top-0 right-0 w-8 h-8 overflow-hidden pointer-events-none">
                      <div className="absolute top-0 right-0 w-6 h-6 bg-gradient-to-bl from-[#ffc107] to-[#f59e0b] -rotate-45 transform origin-top-right translate-x-2 -translate-y-2 shadow-2xs opacity-80 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* PDF Icon + Full Department Name (No Brackets, No Ellipsis) */}
                    <div className="flex items-start gap-4 mb-4 pt-1">
                      {/* Premium Modern 3D Glassmorphic PDF Icon */}
                      <div className="relative flex-shrink-0 w-12 h-14 rounded-2xl bg-gradient-to-br from-red-500 via-rose-600 to-red-700 p-2 shadow-[0_8px_20px_-4px_rgba(225,29,72,0.38)] ring-1 ring-white/30 flex flex-col items-center justify-between overflow-hidden group-hover:scale-110 group-hover:shadow-[0_12px_28px_-4px_rgba(225,29,72,0.5)] transition-all duration-300">
                        {/* Glossy Glass Reflection */}
                        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/5 to-transparent pointer-events-none" />

                        {/* Top Folded Corner Glass Highlight */}
                        <div className="absolute top-0 right-0 w-4 h-4 bg-white/25 backdrop-blur-xs rounded-bl-lg border-b border-l border-white/40 shadow-xs" />

                        {/* Sleek Document Vector Glyph */}
                        <div className="w-full flex items-center justify-start pt-0.5 pl-0.5">
                          <svg className="w-4 h-4 text-white/90 drop-shadow-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                            <polyline points="14 2 14 8 20 8" />
                            <line x1="8" y1="13" x2="16" y2="13" />
                            <line x1="8" y1="17" x2="13" y2="17" />
                          </svg>
                        </div>

                        {/* Ultra-Crisp White PDF Pill Badge */}
                        <div className="w-full bg-white rounded-lg py-0.5 shadow-sm flex items-center justify-center">
                          <span className="text-[10px] font-black tracking-wider text-rose-600 font-sans leading-tight">
                            PDF
                          </span>
                        </div>
                      </div>

                      {/* Full Department Title - Reduced boldness to font-semibold */}
                      <div className="flex-1 min-w-0 pr-2">
                        <h3 className="text-slate-900 font-semibold text-base sm:text-[1.05rem] leading-snug group-hover:text-[#224292] transition-colors break-words">
                          {doc.title}
                        </h3>
                      </div>
                    </div>

                    {/* Normal View PDF Link (Faculty PDF label removed) */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-end mt-auto">
                      <div className="inline-flex items-center gap-1.5 text-[#224292] group-hover:text-[#f59e0b] font-semibold text-xs sm:text-sm transition-colors">
                        <span>View PDF</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.a>
                )
              })}
            </AnimatePresence>
          </div>
        ) : (
          /* Empty State when no results found */
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto shadow-sm">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Search className="w-6 h-6" />
            </div>
            <h4 className="text-slate-800 font-semibold text-base mb-1">No faculty documents found</h4>
            <p className="text-slate-500 text-xs sm:text-sm mb-4">
              We couldn't find any documents matching "{searchQuery}". Please try another keyword.
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="px-4 py-2 bg-[#224292] text-white text-xs sm:text-sm font-semibold rounded-xl hover:bg-[#1b3473] transition-colors cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
