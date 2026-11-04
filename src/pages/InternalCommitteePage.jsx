import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  Shield,
  Target,
  Briefcase,
  UserCheck,
  Calendar,
  ArrowLeft,
  Users,
  CheckCircle2
} from 'lucide-react'
import SEO from '../components/Common/SEO'
import "./studentLife.css"

export default function InternalCommitteePage() {
  useEffect(() => {
    document.title = 'Internal Committee (IC) - KIOT'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const internalCommitteeMembers = [
    { sno: 1, name: "Dr. T.K. Santhi", affiliation: "ASP / English", position: "Presiding Officer", contact: "tkseng@kiot.ac.in" },
    { sno: 2, name: "Dr. N. Santhiyakumari", affiliation: "Professor / ECE", position: "Member", contact: "dirrd@kiot.ac.in" },
    { sno: 3, name: "Dr. P. Navaneethakrishnan", affiliation: "Professor / MECH.", position: "Member", contact: "directorsa@kiot.ac.in" },
    { sno: 4, name: "Ms. B. Jayashree", affiliation: "Advocate, Salem", position: "External Member", contact: "jayashreebaskar3@gmail.com" },
    { sno: 5, name: "Mrs. R. Pushpalatha", affiliation: "AP / CSE", position: "Member", contact: "rplcse@kiot.ac.in" },
    { sno: 6, name: "Dr. A. Gomathi", affiliation: "ASP / AI&DS", position: "Member", contact: "agit@kiot.ac.in" },
    { sno: 7, name: "Mrs. A. Elavarasi", affiliation: "AP / MECH.", position: "Member", contact: "aemech@kiot.ac.in" },
    { sno: 8, name: "Mrs. K. Sudha", affiliation: "AP / Maths (S&H)", position: "Member", contact: "ksmat@kiot.ac.in" },
    { sno: 9, name: "Ms. D. Senchulakshmi", affiliation: "AP / MBA", position: "Member", contact: "dsmba@kiot.ac.in" },
    { sno: 10, name: "Mr. R. Sekar", affiliation: "LT / MECH.", position: "Member", contact: "mechoa@kiot.ac.in" },
    { sno: 11, name: "Mrs. P. Rathinam", affiliation: "Programmer/EMS", position: "Member", contact: "rathinamnatarajan01@gmail.com" },
    { sno: 12, name: "Ms. M. Manju", affiliation: "B.E. II year Mech.", position: "Member (Student)", contact: "2k25me056@kiot.ac.in" },
    { sno: 13, name: "Ms. A. Rekha", affiliation: "B.E. II year ECE", position: "Member (Student)", contact: "2k25ece124@kiot.ac.in" },
    { sno: 14, name: "Mr. K. Jeevanathan", affiliation: "B.E. II year CSE", position: "Member (Student)", contact: "2k25cse097@kiot.ac.in" },
    { sno: 15, name: "Mr. B. Nithish", affiliation: "B.Tech. II year IT", position: "Member (Student)", contact: "2k25it067@kiot.ac.in" }
  ]

  const objectives = [
    "To provide a safe, secure and congenial atmosphere to all the women students and staff members of the institution.",
    "To provide a neutral, confidential and supportive environment for members of the campus who may have been sexually harassed.",
    "The Internal Committee (IC) aims to eliminate workplace sexual harassment by raising awareness on the Sexual Harassment of Women at Workplace (Prevention, Prohibition & Redressal) Act, 2013 (POSH Act) to all the students and employees."
  ]

  const responsibilities = [
    "Formulate and widely disseminate an internal policy or declaration for prohibition, prevention and redressal of sexual harassment at the workplace.",
    "Conduct awareness activities like trainings, seminars etc., to sensitize students and employees about Sexual Harassment Act, 2013.",
    "Create awareness among all students and employees of the institution about SH Act 2013 by organizing workshops, lectures, posters, etc.",
    "Implement Zero Tolerance Policy (ZTP) against sexual harassment in the institution."
  ]

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 font-['Graphik',sans-serif]">
      <SEO 
        title="Internal Committee (IC) - POSH Act | KIOT"
        description="Internal Committee (IC) constituted under the Sexual Harassment of Women at Workplace (Prevention, Prohibition & Redressal) Act, 2013 at Knowledge Institute of Technology (KIOT)."
        keywords="Internal Committee KIOT, POSH Act KIOT, Women Safety KIOT, Internal Complaints Committee Salem, Anti Harassment KIOT"
        breadcrumbs={[
          { name: 'Student Life', url: '/resources/student-life' },
          { name: 'Extra-Curricular', url: '/resources/student-life/extra-curricular' },
          { name: 'Internal Committee (IC)', url: '/resources/student-life/ic' }
        ]}
      />

      {/* ─── HERO BANNER ─── */}
      <div className="relative pt-24 pb-20 bg-gradient-to-r from-[#224292] via-[#1a3478] to-[#122353] text-white overflow-hidden">
        {/* Background Decorative Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-[#ffc107]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <Link
            to="/resources/student-life/extra-curricular"
            className="inline-flex items-center gap-2 text-xs font-bold text-white/80 hover:text-[#ffc107] uppercase tracking-wider mb-6 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Extra-Curricular Clubs
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#ffc107] text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-sm border border-white/10">
              <Shield size={14} /> Statutory Committee
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-4">
              Internal Committee <span className="text-[#ffc107]">(IC)</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-200 font-medium leading-relaxed">
              (As per POSH Act 2013) &bull; The Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013
            </p>
          </motion.div>
        </div>
      </div>

      {/* ─── INTRODUCTION / MANDATE SECTION ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 -mt-10 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-xl shadow-slate-200/60 border border-slate-100"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-[#224292] uppercase tracking-widest mb-3">
            <Sparkles size={16} className="text-[#ffc107]" />
            Establishment & Governance
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#224292] mb-4">
            Safe, Secure, and Respectful Campus Environment
          </h2>
          <p className="text-slate-700 leading-relaxed text-sm sm:text-base text-justify">
            Knowledge Institute of Technology, Salem, an autonomous institution, is dedicated to fostering a secure academic and professional environment for all its women students and employees. In strict compliance with the guidelines stipulated by the University Grants Commission (UGC) and the All India Council for Technical Education (AICTE), and in accordance with the Sexual Harassment of Women at Workplace (Prevention, Prohibition & Redressal) Act, 2013, an Internal Committee was formally constituted at the institution in 2018.
          </p>
        </motion.div>
      </div>

      {/* ─── OBJECTIVES & RESPONSIBILITIES GRID ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Objectives */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-md flex flex-col"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#224292] flex items-center justify-center shrink-0">
              <Target size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#224292]">Aims & Objectives</h3>
              <p className="text-xs text-slate-500 font-medium">Core principles guiding the committee</p>
            </div>
          </div>
          <ul className="space-y-4">
            {objectives.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-[#ffc107] shrink-0 mt-0.5" />
                <span className="text-slate-700 text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Roles & Responsibilities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-md flex flex-col"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#ffc107] flex items-center justify-center shrink-0">
              <Briefcase size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#224292]">Roles & Responsibilities</h3>
              <p className="text-xs text-slate-500 font-medium">Mandates executed by the Internal Committee</p>
            </div>
          </div>
          <ul className="space-y-4">
            {responsibilities.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-[#224292] shrink-0 mt-0.5" />
                <span className="text-slate-700 text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

      </div>

      {/* ─── COMMITTEE MEMBERS TABLE ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-16">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#224292] text-xs font-bold uppercase tracking-wider mb-2">
            <Users size={14} /> Official Composition
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#224292]">
            Internal Committee Members
          </h2>
          <div className="w-16 h-1 bg-[#ffc107] rounded-full mx-auto mt-3" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#224292] text-white">
                  <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-center w-20 border-r border-white/10">S.No.</th>
                  <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider border-r border-white/10">Name</th>
                  <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider border-r border-white/10">Affiliation</th>
                  <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider border-r border-white/10">Position</th>
                  <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider">Contact Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {internalCommitteeMembers.map((member, idx) => (
                  <tr
                    key={idx}
                    className={`group transition-colors ${idx % 2 === 0 ? 'bg-black/[0.01]' : 'bg-transparent'} hover:bg-[#ffc107]/5`}
                  >
                    <td className="px-6 py-4 text-center text-sm font-bold text-[#224292] border-r border-slate-100">{member.sno}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-800 border-r border-slate-100 whitespace-nowrap">{member.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 font-medium border-r border-slate-100 whitespace-nowrap">{member.affiliation}</td>
                    <td className="px-6 py-4 text-sm text-slate-700 font-semibold border-r border-slate-100 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-md text-xs ${
                        member.position.includes('Presiding Officer')
                          ? 'bg-blue-100 text-[#224292] font-bold'
                          : member.position.includes('External')
                          ? 'bg-amber-100 text-amber-900 font-bold'
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {member.position}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-[#224292]">
                      <a href={`mailto:${member.contact}`} className="hover:underline">
                        {member.contact}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* ─── TENURE & FREQUENCY SECTION ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Tenure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-md border border-slate-200 p-6 sm:p-8"
        >
          <h3 className="font-bold text-[#224292] text-lg mb-6 pb-4 border-b border-slate-100 flex items-center gap-2">
            <UserCheck size={20} className="text-[#ffc107]" /> Tenure of IC Members
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="font-semibold text-slate-700">Internal Members</span>
              <span className="font-bold text-[#224292] bg-blue-100/50 px-3 py-1 rounded-full text-sm">3 Years</span>
            </div>
            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="font-semibold text-slate-700">External Members</span>
              <span className="font-bold text-[#224292] bg-blue-100/50 px-3 py-1 rounded-full text-sm">3 Years</span>
            </div>
          </div>
        </motion.div>

        {/* Frequency */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-md border border-slate-200 p-6 sm:p-8"
        >
          <h3 className="font-bold text-[#224292] text-lg mb-6 pb-4 border-b border-slate-100 flex items-center gap-2">
            <Calendar size={20} className="text-[#ffc107]" /> Frequency of Meetings
          </h3>
          <div className="space-y-4">
            <p className="font-bold text-[#224292] text-center bg-blue-50 p-3 rounded-xl text-sm border border-blue-100">
              3 meetings per year (or more frequently, if needed)
            </p>
            <ul className="space-y-3 mt-4">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ffc107] mt-2 shrink-0"></span>
                <span className="text-slate-700 text-sm leading-relaxed">
                  Activities plan for the current academic year
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ffc107] mt-2 shrink-0"></span>
                <span className="text-slate-700 text-sm leading-relaxed">
                  Issues on Sexual Harassment (SH), grievances, prevention and redressal
                </span>
              </li>
            </ul>
          </div>
        </motion.div>

      </div>
    </div>
  )
}

