import React, { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Sparkles,
  Users,
  User,
  GraduationCap,
  Calendar,
  X,
  Code2,
  Trophy,
  Globe,
  ChevronLeft,
  ChevronRight,
  Images
} from 'lucide-react'
import SEO from '../components/Common/SEO'
import "./studentLife.css"

// IEEE Computer Society Logo & Event Images (local assets folder)
import ieeeCsLogo from '../assets/ieee-cs/ieee-cs-logo.webp'
import img1 from '../assets/ieee-cs/img-1.webp'
import img2 from '../assets/ieee-cs/img-2.webp'
import img3 from '../assets/ieee-cs/img-3.webp'
import img4 from '../assets/ieee-cs/img-4.webp'
import img5 from '../assets/ieee-cs/img-5.webp'
import img6 from '../assets/ieee-cs/img-6.webp'
import img7 from '../assets/ieee-cs/img-7.webp'
import img8 from '../assets/ieee-cs/img-8.webp'
import img9 from '../assets/ieee-cs/img-9.webp'
import img10 from '../assets/ieee-cs/img-10.webp'
import img11 from '../assets/ieee-cs/img-11.webp'
import img12 from '../assets/ieee-cs/img-12.webp'
import img13 from '../assets/ieee-cs/img-13.webp'
import img14 from '../assets/ieee-cs/img-14.webp'
import img15 from '../assets/ieee-cs/img-15.webp'
import img16 from '../assets/ieee-cs/img-16.webp'
import img17 from '../assets/ieee-cs/img-17.webp'
import img18 from '../assets/ieee-cs/img-18.webp'
import img19 from '../assets/ieee-cs/img-19.webp'
import img21 from '../assets/ieee-cs/img-21.webp'
import img22 from '../assets/ieee-cs/img-22.webp'
import img23 from '../assets/ieee-cs/img-23.webp'
import img24 from '../assets/ieee-cs/img-24.webp'
import img25 from '../assets/ieee-cs/img-25.webp'
import img26 from '../assets/ieee-cs/img-26.webp'
import img27 from '../assets/ieee-cs/img-27.webp'
import img28 from '../assets/ieee-cs/img-28.webp'
import img29 from '../assets/ieee-cs/img-29.webp'
import img30 from '../assets/ieee-cs/img-30.webp'
import img31 from '../assets/ieee-cs/img-31.webp'
import img32 from '../assets/ieee-cs/img-32.webp'
import img33 from '../assets/ieee-cs/img-33.webp'
import img34 from '../assets/ieee-cs/img-34.webp'
import img35 from '../assets/ieee-cs/img-35.webp'
import img36 from '../assets/ieee-cs/img-36.webp'
import img37 from '../assets/ieee-cs/img-37.webp'
import img38 from '../assets/ieee-cs/img-38.webp'
import img39 from '../assets/ieee-cs/img-39.webp'
import img40 from '../assets/ieee-cs/img-40.webp'
import img41 from '../assets/ieee-cs/img-41.webp'
import img42 from '../assets/ieee-cs/img-42.webp'
import img43 from '../assets/ieee-cs/img-43.webp'
import img44 from '../assets/ieee-cs/img-44.webp'
import img45 from '../assets/ieee-cs/img-45.webp'
import img46 from '../assets/ieee-cs/img-46.webp'
import img47 from '../assets/ieee-cs/img-47.webp'
import img48 from '../assets/ieee-cs/img-48.webp'
import img49 from '../assets/ieee-cs/img-49.webp'
import img50 from '../assets/ieee-cs/img-50.webp'
import img51 from '../assets/ieee-cs/img-51.webp'
import img52 from '../assets/ieee-cs/img-52.webp'
import img53 from '../assets/ieee-cs/img-53.webp'
import img54 from '../assets/ieee-cs/img-54.webp'
import img55 from '../assets/ieee-cs/img-55.webp'

export default function IeeeCsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const [activeYear, setActiveYear] = useState('2026–2027')
  const [galleryFilter, setGalleryFilter] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  }

  const objectives = [
    {
      title: "Hands-On Computing",
      desc: "Give students hands-on experience with programming, cloud services, data science and design.",
      icon: Code2,
      color: "from-blue-500/10 to-blue-100/50",
      iconColor: "text-[#224292]"
    },
    {
      title: "Contests & Exhibitions",
      desc: "Help students practise teamwork and problem-solving through coding contests and project exhibitions.",
      icon: Trophy,
      color: "from-yellow-400/10 to-yellow-100/50",
      iconColor: "text-[#d4a017]"
    },
    {
      title: "Industry Connect",
      desc: "Connect students with professionals who can demonstrate how they use computing in their work.",
      icon: Globe,
      color: "from-[#224292]/10 to-[#224292]/5",
      iconColor: "text-[#224292]"
    },
    {
      title: "Peer Teaching & Outreach",
      desc: "Encourage student members to teach their peers and share what they learn with local communities.",
      icon: Users,
      color: "from-amber-500/10 to-orange-100/50",
      iconColor: "text-amber-600"
    }
  ]

  const facultyIncharges = [
    {
      name: "Mr. T. Karthikeyan",
      role: "Faculty Advisor, IEEE Computer Society, KIOT",
      label: "Faculty Advisor"
    },
    {
      name: "Mrs. E. Kiruthika",
      role: "IEEE CS Coordinator and Assistant Professor, CSE",
      label: "IEEE CS Coordinator"
    }
  ]

  const studentOfficeBearers = [
    { name: "Gowri R", role: "Chair", dept: "CSE" },
    { name: "Nishanth M", role: "Vice Chair", dept: "CSE" },
    { name: "Jayitri S", role: "Secretary", dept: "CSE" },
    { name: "Srinithi E", role: "Treasurer", dept: "CSE" },
    { name: "Kiran Kumar N P S", role: "Webmaster", dept: "CSE" }
  ]

  const activitiesData = {
    "2026–2027": [
      {
        sno: 1,
        date: "06.06.2026",
        event: "Say No to Plastic – World Environment Day Awareness Rally",
        venue: "Kakapalayam",
        level: "Community",
        guest: "IEEE student members and faculty coordinators",
        participants: "70 students",
        photos: [img40, img43, img54, img41]
      },
      {
        sno: 2,
        date: "14.07.2026",
        event: "Workshop on Data Science Essentials Using Python",
        level: "Department",
        guest: "Mr. P. Gokulnath, Associate Professor of Practice, CSE and Database Consultant, Kumaran Systems",
        participants: "246 second-year CSE students",
        photos: [img46]
      },
      {
        sno: 3,
        date: "07.08.2026",
        event: "Hands-On Session on Data Analytics for Business Insights",
        venue: "CC1 Laboratory",
        level: "Department",
        guest: "Mr. T. Rajan, Lecturer, University of West London, RAK Campus, UAE",
        participants: "65 CSE students",
        photos: [img49]
      },
      {
        sno: 4,
        date: "11.08.2026",
        event: "Knowledge Transfer Session on AI-Driven Radio Chip Design and Spectrum Analysis",
        venue: "Room C302",
        level: "Chapter",
        guest: "Third-year CSE student members of IEEE CS",
        participants: "40 IEEE CS students",
        photos: [img51]
      },
      {
        sno: 5,
        date: "15.08.2026",
        event: "Village Awareness Programme on Water Conservation and Community Development",
        venue: "Kanagagiri village",
        level: "Community",
        guest: "KIOT student volunteers",
        participants: "50 community members",
        photos: [img48]
      },
      {
        sno: 6,
        date: "03.09.2026",
        event: "IEEE Computer Society Student Branch Membership Orientation Program",
        level: "Department",
        guest: "IEEE CS Student Branch Chapter",
        participants: "225 first-year CSE students",
        photos: [img52]
      },
      {
        sno: 7,
        date: "03.09.2026 and 05.09.2026",
        event: "Workshop on “Network Automation Basics for Beginners using Cisco Packet Tracer and Wireshark”",
        level: "Department",
        guest: "Mr. V. Hari Prasanna, Associate Professor of Practice, CSE and Proprietor, P2G Tech",
        participants: "268 second-year CSE students",
        photos: [img30, img17, img38]
      },
      {
        sno: 8,
        date: "07–16.09.2026",
        event: "Certification Training Program for AWS Cloud Practitioner",
        level: "Institute",
        guest: "Lokesh K, Deektchanya R S and Dhiwakar, trainers at Thiran360AI",
        participants: "17 students (11 CSE and 6 CSBS)",
        photos: [img12, img13, img15]
      },
      {
        sno: 9,
        date: "08–16.09.2026",
        event: "Alumni Talk Series – Java 8, Advanced Java Features and Front-End Technologies",
        venue: "Department Industry Vertical, 8–16 September 2026",
        level: "Department",
        guest:
          "• Mr. B. Balaji, Senior Software Engineer, Symplr (2017 batch) [08–09.09.2026]\n" +
          "• Mr. A. Saravanan, Tech Lead Engineer, Incedo Solutions (2014 batch) [10–11.09.2026]\n" +
          "• Mr. Dharveshmydeen K, Technical Consultant, Hakuna Matata (2016 batch) [10–11.09.2026]\n" +
          "• Mr. Kuppuraj S, Founder, Optimus Bytes Technologies (2015 batch) [15–16.09.2026]",
        subSessions: [
          {
            date: "08–09.09.2026",
            title: "Java 8 and Advanced Java Features",
            desc: "The talk showed how lambdas, functional interfaces and method references work with the Stream API.",
            speaker: "Mr. B. Balaji, Senior Software Engineer, Symplr (2017 batch)"
          },
          {
            date: "10–11.09.2026",
            title: "Java 8 and Advanced Java Features",
            desc: "Topics included collectors, Optional, the Date and Time API, CompletableFuture and parallel streams.",
            speaker: "Mr. A. Saravanan, Tech Lead Engineer, Incedo Solutions (2014 batch)"
          },
          {
            date: "10–11.09.2026",
            title: "Front-End Technologies",
            desc: "Students explored JavaScript callbacks and closures, wireframes, React components, Redux and Next.js.",
            speaker: "Mr. Dharveshmydeen K, Technical Consultant, Hakuna Matata (2016 batch)"
          },
          {
            date: "15–16.09.2026",
            title: "Front-End Technologies",
            desc: "Covered Figma prototypes, async JavaScript, React Hooks, Redux Thunk and deployment.",
            speaker: "Mr. Kuppuraj S, Founder, Optimus Bytes Technologies (2015 batch)"
          }
        ],
        participants: "108 third-year CSE students across all four sessions",
        photos: [img14, img16, img50, img28]
      },
      {
        sno: 10,
        date: "09–23.09.2026",
        event: "Value Added Course on Flutter Mobile App Development with AI-Assisted Learning",
        level: "Institute",
        guest: "Mr. M. Vishnu, Flutter and Full Stack Developer, and the ImageCon Academy team",
        participants: "52 students",
        photos: [img22, img11]
      },
      {
        sno: 11,
        date: "10–11.09.2026",
        event: "HackNova’26 – National Level Hackathon",
        level: "National",
        guest: "Chief guests Mr. R. Venkatachalam, Dr. V. P. Ajay and Mr. G. PrithiviRaj",
        participants: "210 engineering students",
        photos: [img4]
      },
      {
        sno: 12,
        date: "25.09.2026",
        event: "Campus Coders League (CCL 2.0)",
        level: "Institute",
        guest: "IEEE CS, Synergy Squad and SCINTEL Association",
        participants: "190 finalists",
        photos: [img5, img19]
      },
      {
        sno: 13,
        date: "28–30.09.2026",
        event: "MongoDB TechOdyssey Hackathon",
        level: "Institute",
        guest: "CSE and CSBS departments with SmartBridge",
        participants: "250+ students in 53 teams",
        photos: [img7]
      },
      {
        sno: 14,
        date: "02.10.2026",
        event: "Drug-Free Signature Campaign",
        venue: "Kandankulam village",
        level: "Community",
        guest: "IEEE student volunteers",
        participants: "35 residents",
        photos: [img8, img23]
      },
      {
        sno: 15,
        date: "06.10.2026",
        event: "Awareness Session on Generative AI",
        venue: "GHSS Vembadithalam, Salem",
        level: "School outreach",
        guest: "Mrs. E. Kiruthika and Mr. S. Walter Vetrivel, Assistant Professors, CSE",
        participants: "35 Class XI students",
        photos: [img1, img6, img3, img21]
      },
      {
        sno: 16,
        date: "06.10.2026",
        event: "IEEE Day 2026 – Online Technical Quiz",
        level: "Institute",
        guest: "IEEE CS Student Branch Chapter",
        participants: "144 students",
        photos: [img55, img32, img18]
      },
      {
        sno: 17,
        date: "13.11.2026",
        event: "Emerging Technologies Awareness Session for School Students",
        venue: "Lotus Matriculation Higher Secondary School students at KIOT",
        level: "School outreach",
        guest: "IEEE CS Student Branch Chapter and Department of CSE",
        participants: "53 Class VII students",
        photos: [img47]
      },
      {
        sno: 18,
        date: "17.12.2026",
        event: "IEEE and Hackathon Awareness Program: From Idea to Innovation",
        venue: "Mini-hackathon at KIOT",
        level: "Department",
        guest: "Srinithi E, Kiran Kumar N P S, Subharanjini M, Yuganthika P, Vinodhan V & Prasanna K",
        participants: "240 first-year CSE students",
        photos: [img37, img9, img10, img2, img27, img36, img29, img31, img42]
      }
    ],
    "2025–2026": [
      {
        sno: 1,
        date: "22.12.2025 to 05.01.2026",
        event: "Value Added Course on GenAI-Based Machine Learning",
        level: "Institute",
        guest: "Ms. B. Indumathi, ML Engineer, ImageCon Academy, Salem",
        participants: "144 second-year students",
        photos: [img25]
      },
      {
        sno: 2,
        date: "26.12.2025",
        event: "Campus Coders League (CCL)",
        venue: "CC5, CC7, CC8, CC11 and CC12",
        level: "Institute",
        guest: "IEEE CS, SCINTEL Association, ISTE and BDBI Club",
        participants: "84 finalists",
        photos: [img24]
      },
      {
        sno: 3,
        date: "24.01.2026",
        event: "IEEE Computer Society Student Branch Chapter Inauguration",
        venue: "D-Block Seminar Hall",
        level: "Chapter",
        guest: "Dr. Ramalatha Marimuthu, Vice Chair (Industry), IEEE Madras Section, Director – iXplore Foundation for Sustainable Development",
        participants: "130 students",
        photos: [img26]
      },
      {
        sno: 4,
        date: "13.02.2026",
        event: "Project Expo (Intra-College Event)",
        venue: "ARIVOLI 2K’26",
        level: "Institute",
        guest: "Baliram K. Mutagekar, CEO and Co-founder, Saksham",
        participants: "76 B.E. and B.Tech. students",
        photos: [img35]
      },
      {
        sno: 5,
        date: "19.02.2026",
        event: "Workshop on UI/UX Design",
        level: "Department",
        guest: "Gowri R and Aruna M, IEEE CS Executive Members, KIOT",
        participants: "70 second-year CSE students",
        photos: [img53]
      },
      {
        sno: 6,
        date: "24.03.2026",
        event: "User Experience Design Workshop",
        level: "Department",
        guest: "Gowri R and Aruna M, IEEE CS Executive Members, KIOT",
        participants: "40 second-year CSE students",
        photos: [img44]
      },
      {
        sno: 7,
        date: "27.03.2026",
        event: "Explore the Power of LinkedIn, Hackathons & Skill Building",
        level: "Department",
        guest: "Elango K and Dinesh G, KIOT students",
        participants: "150 first-year CSE students",
        photos: [img34]
      },
      {
        sno: 8,
        date: "02.04.2026",
        event: "A Hands-On Session on Unlocking the Power of DevOps",
        venue: "CC1 Laboratory",
        level: "Department",
        guest: "AMS Alaksandar Jesus Gene, Full Stack Developer, SKRIPTX and Premkumar Gontrand, Co-founder, VYNELIXAI",
        participants: "45 third-year students",
        photos: [img33]
      },
      {
        sno: 9,
        date: "02.04.2026",
        event: "Seminar on Exploring the Power of AI and Machine Learning",
        venue: "D-Block Seminar Hall",
        level: "Department",
        guest: "Mr. Jayasurya Gnanavel, CEO, Cybernaut EdTech",
        participants: "200 second-year students",
        photos: [img45]
      },
      {
        sno: 10,
        date: "08.04.2026",
        event: "Cyber Shield: Securing the Digital World Workshop",
        venue: "CC11 and CC12 Laboratories",
        level: "Chapter",
        guest: "Dharshini U M and Akash V, KIOT students",
        participants: "70 first-year IEEE members",
        photos: [img39]
      }
    ]
  }

  const consolidatedReport = [
    { year: "2025–2026", period: "December 2025 to April 2026", count: 10 },
    { year: "2026–2027", period: "June to December 2026", count: 18 }
  ]

  // Build flat gallery list from all 28 activities (54 event photos total)
  const allGalleryImages = useMemo(() => {
    const items = []
    Object.entries(activitiesData).forEach(([year, events]) => {
      events.forEach((ev) => {
        ev.photos.forEach((src, pIdx) => {
          const sub = ev.subSessions?.[pIdx]
          items.push({
            src,
            year,
            date: sub ? sub.date : ev.date,
            level: ev.level,
            title: sub ? `${ev.event} — ${sub.title}` : ev.event,
            subtitle: sub ? `${sub.speaker} • ${sub.desc}` : (ev.venue ? `${ev.venue} • ${ev.guest}` : ev.guest),
          })
        })
      })
    })
    return items
  }, [])

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'All') return allGalleryImages
    return allGalleryImages.filter((item) => item.year === galleryFilter)
  }, [allGalleryImages, galleryFilter])

  const openLightboxForSrc = (src) => {
    const idx = allGalleryImages.findIndex((item) => item.src === src)
    if (idx !== -1) setLightboxIndex(idx)
  }

  const activeLightboxItem = lightboxIndex !== null ? allGalleryImages[lightboxIndex] : null

  const getLevelBadgeStyle = (level) => {
    const l = (level || '').toLowerCase()
    if (l.includes('national')) return 'bg-rose-50 text-rose-700 border-rose-200'
    if (l.includes('institute')) return 'bg-blue-50 text-[#224292] border-blue-200'
    if (l.includes('department')) return 'bg-indigo-50 text-indigo-700 border-indigo-200'
    if (l.includes('chapter')) return 'bg-amber-50 text-amber-800 border-amber-200'
    if (l.includes('community')) return 'bg-emerald-50 text-emerald-700 border-emerald-200'
    if (l.includes('school')) return 'bg-purple-50 text-purple-700 border-purple-200'
    return 'bg-slate-100 text-slate-700 border-slate-200'
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 selection:bg-[#ffc107]/20">
      <SEO
        title="IEEE Computer Society Student Branch Chapter | KIOT"
        description="Explore IEEE Computer Society Student Branch Chapter at Knowledge Institute of Technology (KIOT), Salem — workshops, HackNova, coding contests, alumni talks, and community outreach."
        keywords="IEEE Computer Society KIOT, IEEE CS Student Branch Chapter Salem, HackNova KIOT, Campus Coders League KIOT, CSE Clubs KIOT"
        breadcrumbs={[
          { name: 'Student Life', url: '/resources/student-life' },
          { name: 'Professional Societies', url: '/resources/student-life/professional-societies' },
          { name: 'IEEE Computer Society', url: '/resources/student-life/ieee-cs' }
        ]}
      />

      {/* ─── HERO HEADER SECTION ─── */}
      <div
        className="relative pt-14 pb-20 overflow-hidden rounded-b-[3rem] lg:rounded-b-[4rem]"
        style={{ backgroundColor: '#224292' }}
      >
        {/* Background Grid Ornament */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />

        {/* Gradient Orbs */}
        <div
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full pointer-events-none"
          style={{ backgroundColor: 'rgba(34,66,146,0.3)', filter: 'blur(100px)' }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full pointer-events-none"
          style={{ backgroundColor: 'rgba(255,193,7,0.12)', filter: 'blur(100px)' }}
        />

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto flex flex-col items-center"
          >
            {/* Official IEEE Computer Society Logo */}
            <div className="bg-white rounded-2xl px-6 py-3.5 shadow-xl mb-6 border border-white/20">
              <img
                src={ieeeCsLogo}
                alt="IEEE Computer Society Logo"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </div>

            <h1
              className="font-black tracking-tight leading-tight mb-3"
              style={{ fontSize: 'clamp(1.85rem, 4.5vw, 3rem)', color: '#ffc107' }}
            >
              IEEE Computer Society Student Branch Chapter
            </h1>

            <p
              className="font-bold tracking-wide uppercase mb-2 text-white/90"
              style={{ fontSize: 'clamp(0.85rem, 1.8vw, 1.1rem)', letterSpacing: '0.05em' }}
            >
              Knowledge Institute of Technology, Salem
            </p>
            <p className="font-semibold text-white/70 text-xs sm:text-sm">
              Department of Computer Science and Engineering (CSE)
            </p>
          </motion.div>
        </div>
      </div>

      {/* ─── ABOUT SECTION ─── */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 -mt-12 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white rounded-[1.5rem] sm:rounded-[2.5rem] border border-slate-100 p-5 sm:p-8 lg:p-16"
          style={{ boxShadow: '0 50px 100px -20px rgba(10,26,63,0.08)' }}
        >
          <div className="space-y-6">
            <div
              className="inline-flex items-center gap-1.5 uppercase font-black"
              style={{ fontSize: '0.7rem', letterSpacing: '0.15em', color: '#224292' }}
            >
              <Sparkles size={14} style={{ color: '#ffc107' }} />
              About Us
            </div>

            <h2
              className="font-extrabold tracking-tight leading-tight"
              style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.85rem)', color: '#224292' }}
            >
              IEEE Computer Society Student Branch Chapter
            </h2>

            <div className="space-y-4 text-[14px] font-normal text-slate-800 leading-[25.2px] text-justify">
              <p>
                The IEEE Computer Society Student Branch Chapter at Knowledge Institute of Technology (KIOT) brings students together to learn computing through workshops, peer-led sessions and team competitions. The chapter works with the Department of Computer Science and Engineering (CSE), other student groups and industry professionals.
              </p>
              <p>
                Members teach their peers about cybersecurity and design, build applications at HackNova and introduce school students to emerging technologies. Volunteers also lead community awareness campaigns.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ─── OBJECTIVES SECTION ─── */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 mt-10">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2
            className="font-black tracking-tight"
            style={{ fontSize: 'clamp(1.4rem, 3vw, 2.1rem)', color: '#224292' }}
          >
            Objectives
          </h2>
          <div className="w-20 h-1.5 rounded-full mx-auto mt-6" style={{ backgroundColor: '#ffc107' }} />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {objectives.map((obj, idx) => {
            const Icon = obj.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white rounded-2xl flex flex-col group relative overflow-hidden transition-all duration-500 hover:-translate-y-2"
                style={{
                  padding: '1.4rem 1.6rem',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.12), 0 2px 6px rgba(0,0,0,0.08)',
                  border: '1px solid #f1f5f9'
                }}
              >
                <div
                  className="absolute top-0 right-0 w-16 h-16 rounded-bl-[2.5rem] transition-all duration-500 group-hover:scale-110"
                  style={{ background: 'linear-gradient(135deg, #f8fafc, rgba(241,245,249,0.5))' }}
                />

                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 relative z-10 bg-gradient-to-br ${obj.color}`}>
                  <Icon size={18} className={obj.iconColor} />
                </div>

                <h3
                  className="font-black mb-3 relative z-10 transition-colors duration-300 group-hover:text-[#ffc107]"
                  style={{ fontSize: '0.95rem', color: '#224292' }}
                >
                  {obj.title}
                </h3>

                <p className="text-[13px] font-normal leading-[21px] text-slate-800 relative z-10 flex-grow text-justify">
                  {obj.desc}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* ─── FACULTY IN-CHARGES & OFFICE BEARERS SECTION ─── */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 mt-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2
            className="font-black tracking-tight"
            style={{ fontSize: 'clamp(1.4rem, 3vw, 2.1rem)', color: '#224292' }}
          >
            Faculty In-charges & Office Bearers
          </h2>
          <div className="w-20 h-1.5 rounded-full mx-auto mt-6" style={{ backgroundColor: '#ffc107' }} />
        </div>

        {/* Faculty In-charges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-10">
          {facultyIncharges.map((fac, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 flex items-center gap-6 border border-slate-100 relative overflow-hidden transition-all duration-500 hover:-translate-y-1"
              style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.12), 0 2px 6px rgba(0,0,0,0.08)' }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'rgba(34, 66, 146, 0.08)' }}
              >
                <GraduationCap size={28} style={{ color: '#224292' }} />
              </div>
              <div>
                <span className="uppercase font-black tracking-wider text-xs block mb-1" style={{ color: '#ffc107' }}>
                  {fac.label}
                </span>
                <h3 className="font-black text-base mb-1" style={{ color: '#224292' }}>
                  {fac.name}
                </h3>
                <p className="font-medium text-xs text-slate-600">
                  {fac.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Student Office Bearers Grid */}
        <div>
          <h3 className="font-black text-center text-md mb-8 uppercase tracking-wider" style={{ color: '#224292' }}>
            Office Bearers
          </h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 max-w-5xl mx-auto"
          >
            {studentOfficeBearers.map((bearer, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white rounded-xl p-4 flex flex-col items-center text-center border border-slate-100 transition-all duration-300 hover:shadow-lg"
                style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mb-3"
                  style={{ backgroundColor: 'rgba(34, 66, 146, 0.06)' }}
                >
                  <User size={18} style={{ color: '#224292' }} />
                </div>
                <div className="min-w-0 w-full">
                  <span className="uppercase font-black tracking-wider text-[9px] block mb-1" style={{ color: '#ffc107' }}>
                    {bearer.role}
                  </span>
                  <h4 className="text-[14px] font-semibold text-slate-800 truncate">
                    {bearer.name}
                  </h4>
                  <p className="text-[11px] font-medium text-slate-400 mt-0.5">
                    {bearer.dept}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ─── CHAPTER ACTIVITIES SECTION ─── */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 mt-14 mb-8">
        <div className="text-center max-w-3xl mx-auto mb-6">
          <h2
            className="font-black tracking-tight"
            style={{ fontSize: 'clamp(1.4rem, 3vw, 2.1rem)', color: '#224292' }}
          >
            Chapter Activities
          </h2>
          <div className="w-20 h-1.5 rounded-full mx-auto mt-5 mb-4" style={{ backgroundColor: '#ffc107' }} />
          <p className="text-slate-600 text-xs sm:text-sm font-medium">
            28 events grouped by academic year and ordered by start date.
          </p>
        </div>

        {/* Academic Year Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          {Object.keys(activitiesData).map((year) => (
            <button
              key={year}
              onClick={() => setActiveYear(year)}
              className="px-6 py-3 rounded-full font-black text-xs transition-all duration-300 transform active:scale-95 shadow-md cursor-pointer"
              style={{
                backgroundColor: activeYear === year ? '#224292' : '#ffffff',
                color: activeYear === year ? '#ffffff' : '#224292',
                border: `2px solid ${activeYear === year ? '#224292' : 'rgba(34, 66, 146, 0.15)'}`,
                boxShadow: activeYear === year ? '0 10px 20px rgba(34, 66, 146, 0.2)' : '0 4px 6px rgba(0, 0, 0, 0.05)'
              }}
            >
              Academic Year {year} ({activitiesData[year].length})
            </button>
          ))}
        </div>

        {/* Table Container */}
        <motion.div
          key={activeYear}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#224292] text-white">
                  <th className="px-4 py-3.5 text-[11px] font-black tracking-wider border-r border-white/10 w-12 text-center">S.No</th>
                  <th className="px-4 py-3.5 text-[11px] font-black tracking-wider border-r border-white/10 w-32 text-center">Date</th>
                  <th className="px-4 py-3.5 text-[11px] font-black tracking-wider border-r border-white/10 min-w-[240px] text-left">Name of the Event</th>
                  <th className="px-4 py-3.5 text-[11px] font-black tracking-wider border-r border-white/10 w-28 text-center">Level</th>
                  <th className="px-4 py-3.5 text-[11px] font-black tracking-wider border-r border-white/10 min-w-[220px] text-left">Resource Person / Organiser</th>
                  <th className="px-4 py-3.5 text-[11px] font-black tracking-wider w-40 text-center">No. of Participants</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activitiesData[activeYear].map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-4 py-3.5 text-[13.5px] font-bold text-center text-[#224292] border-r border-slate-100 align-top">
                      {item.sno}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] font-medium text-center text-slate-800 border-r border-slate-100 align-top whitespace-nowrap">
                      <div className="inline-flex items-center justify-center gap-1.5">
                        <Calendar size={13} className="text-[#224292]/60 shrink-0" />
                        <span>{item.date}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[13.5px] text-left border-r border-slate-100 align-top leading-relaxed">
                      <span className="font-bold text-[#224292]">{item.event}</span>
                      {item.venue && (
                        <p className="text-[12px] text-slate-500 font-medium mt-1">
                          {item.venue}
                        </p>
                      )}
                      {item.subSessions && (
                        <ul className="mt-2.5 space-y-2 border-t border-slate-100 pt-2">
                          {item.subSessions.map((sub, sIdx) => (
                            <li key={sIdx} className="text-[12px] text-slate-700 leading-snug bg-slate-50/80 p-2 rounded-lg border border-slate-100">
                              <span className="font-bold text-[#224292]">{sub.date} — {sub.title}:</span> {sub.desc}
                            </li>
                          ))}
                        </ul>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-center border-r border-slate-100 align-top">
                      <span className={`inline-block px-2.5 py-1 rounded-lg text-[11px] font-bold border whitespace-nowrap ${getLevelBadgeStyle(item.level)}`}>
                        {item.level}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[13px] font-normal text-left text-slate-800 border-r border-slate-100 align-top leading-relaxed whitespace-pre-line">
                      {item.guest}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] font-semibold text-center text-slate-800 align-top bg-slate-50/40">
                      {item.participants}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* ─── CONSOLIDATED YEAR-WISE REPORT SECTION ─── */}
      <div className="max-w-4xl mx-auto px-3 sm:px-6 mt-14 mb-8">
        <div className="text-center mb-6">
          <h2 className="font-black tracking-tight text-xl sm:text-2xl" style={{ color: '#224292' }}>
            IEEE Computer Society – Consolidated Year-wise Report of Activities
          </h2>
          <div className="w-16 h-1.5 rounded-full mx-auto mt-4" style={{ backgroundColor: '#ffc107' }} />
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#224292] text-white">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-center border-r border-white/10">Academic Year</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-center border-r border-white/10">Period Covered</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-center">No. of Events</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {consolidatedReport.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-[14px] font-semibold text-slate-800 text-center border-r border-slate-100">{row.year}</td>
                  <td className="px-6 py-4 text-[14px] font-normal text-slate-700 text-center border-r border-slate-100">{row.period}</td>
                  <td className="px-6 py-4 text-[14px] font-bold text-[#224292] text-center">{row.count}</td>
                </tr>
              ))}
              <tr className="bg-blue-50/70 font-bold">
                <td className="px-6 py-4 text-[14px] font-black text-[#224292] text-center border-r border-blue-100">Total</td>
                <td className="px-6 py-4 text-[14px] font-bold text-[#224292] text-center border-r border-blue-100">December 2025 to December 2026</td>
                <td className="px-6 py-4 text-[15px] font-black text-[#224292] text-center">28</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── EVENT GALLERY SECTION ─── */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 mt-14 mb-8 gallery-section">
        <div className="text-center max-w-2xl mx-auto mb-6 gallery-header">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#224292] text-xs font-bold uppercase tracking-wider mb-2">
            <Images size={14} className="text-[#ffc107]" /> {allGalleryImages.length} Event Photos
          </div>
          <h2 className="font-black tracking-tight" style={{ fontSize: 'clamp(1.4rem, 3vw, 2.1rem)', color: '#224292' }}>
            Event Gallery
          </h2>
          <div className="w-20 h-1.5 rounded-full mx-auto mt-4" style={{ backgroundColor: '#ffc107' }} />
          <p className="mt-4 text-slate-600 font-medium text-sm">
            Glimpses of workshops, HackNova’26, Campus Coders League, alumni talks, and outreach programmes by the IEEE Computer Society Student Branch Chapter.
          </p>

          {/* Gallery Year Filter */}
          <div className="flex flex-wrap justify-center gap-3 mt-5">
            {['All', '2026–2027', '2025–2026'].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setGalleryFilter(yr)}
                className="px-4 py-2 rounded-full font-bold text-xs transition-all cursor-pointer"
                style={{
                  backgroundColor: galleryFilter === yr ? '#224292' : '#ffffff',
                  color: galleryFilter === yr ? '#ffffff' : '#224292',
                  border: `1.5px solid ${galleryFilter === yr ? '#224292' : 'rgba(34, 66, 146, 0.2)'}`
                }}
              >
                {yr === 'All' ? `All Photos (${allGalleryImages.length})` : yr}
              </button>
            ))}
          </div>
        </div>

        <div className="gallery-grid">
          {filteredGallery.map((img, idx) => (
            <div
              key={idx}
              className="gallery-item relative overflow-hidden cursor-pointer group"
              onClick={() => openLightboxForSrc(img.src)}
            >
              <img
                src={img.src}
                alt={img.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#224292]/95 via-[#224292]/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4">
                <span className="text-[#ffc107] font-bold text-[10px] uppercase tracking-wider mb-1">
                  {img.date} • {img.level}
                </span>
                <p className="text-white font-bold text-xs leading-snug line-clamp-3">{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── LIGHTBOX POPUP ─── */}
      {activeLightboxItem && (
        <div className="lightbox-overlay" onClick={() => setLightboxIndex(null)}>
          <div
            className="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-w-5xl w-full max-h-[90vh] md:max-h-[82vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-800 transition-colors shadow cursor-pointer"
              onClick={() => setLightboxIndex(null)}
            >
              <X size={20} />
            </button>

            {/* Left side: Image + Prev/Next */}
            <div className="md:w-3/5 bg-slate-950 flex items-center justify-center p-3 relative min-h-[280px] md:min-h-0">
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => setLightboxIndex((prev) => (prev - 1 + allGalleryImages.length) % allGalleryImages.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-[#ffc107] text-[#224292] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>

              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                className="max-w-full max-h-[42vh] md:max-h-[75vh] object-contain rounded-lg"
              />

              <button
                type="button"
                aria-label="Next image"
                onClick={() => setLightboxIndex((prev) => (prev + 1) % allGalleryImages.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-[#ffc107] text-[#224292] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>

              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/60 text-white text-[11px] font-semibold">
                {lightboxIndex + 1} / {allGalleryImages.length}
              </span>
            </div>

            {/* Right side: Event Info */}
            <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-center bg-white overflow-y-auto">
              <div className="inline-flex items-center gap-1.5 uppercase font-black text-xs mb-3 text-[#224292]">
                <Calendar size={14} style={{ color: '#ffc107' }} />
                {activeLightboxItem.date} • {activeLightboxItem.year}
              </div>
              <span className={`inline-block w-fit px-2.5 py-0.5 rounded-md text-[11px] font-bold border mb-3 ${getLevelBadgeStyle(activeLightboxItem.level)}`}>
                {activeLightboxItem.level}
              </span>
              <h3 className="font-extrabold text-lg sm:text-xl text-[#224292] leading-snug mb-3">
                {activeLightboxItem.title}
              </h3>
              <p className="text-[13.5px] font-normal text-slate-700 leading-relaxed whitespace-pre-line">
                {activeLightboxItem.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
