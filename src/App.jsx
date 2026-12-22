import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { useState, useEffect, Suspense } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import safeLazy from './utils/safeLazy'

// Common Components
import Header from './components/Common/Header'
import ScrollToTop from './components/Common/ScrollToTop'
import Preloader from './components/Common/Preloader'
import Footer from './components/Common/Footer'
import ChatBot from './components/Common/ChatBot'
import ErrorBoundary from './components/Common/ErrorBoundary'

// Page Components
const Home = safeLazy(() => import('./pages/Home'))
import AboutUsPage from './pages/AboutUsPage'
import OurValuesPage from './pages/OurValuesPage'
import LeadershipPage from './pages/LeadershipPage'
import HeadOfDepartmentPage from './pages/HeadOfDepartmentPage'
import AccreditationPage from './pages/AccreditationPage'
import GoverningCouncilPage from './pages/GoverningCouncilPage'
import GuidelinesPage from './pages/GuidelinesPage'
const CollegeRulesPage = safeLazy(() => import('./pages/CollegeRulesPage'))
const KiotFacultyListPage = safeLazy(() => import('./pages/KiotFacultyListPage'))
import IQACPage from './pages/IQACPage'
import UnderConstruction from './components/UnderConstruction/UnderConstruction'
import PlacementOverviewPage from './pages/PlacementOverviewPage'
import { GraduationCap, X } from 'lucide-react'
import TrainingOverviewPage from './pages/TrainingOverviewPage'
import RecruitmentProcessPage from './pages/RecruitmentProcessPage'
import OutcomesOverviewPage from './pages/OutcomesOverviewPage'
import AcademicsPageWrapper from './pages/AcademicsPage'
import CourseDetailPageWrapper from './pages/CourseDetailPageWrapper'

const RecruitmentPage = safeLazy(() => import('./pages/Recruitment'))
const ContactPage = safeLazy(() => import('./pages/ContactPage'))
const EventsPage = safeLazy(() => import('./pages/EventsPage'))
const DepartmentPage = safeLazy(() => import('./pages/DepartmentPage'))
const LabDetailPage = safeLazy(() => import('./pages/LabDetailPage'))
const StudentsAdmittedDepartmentPage = safeLazy(() => import('./pages/StudentsAdmittedDepartmentPage'))
const NotFoundPage = safeLazy(() => import('./pages/NotFoundPage'))
const AdmissionsPageWrapper = safeLazy(() => import('./pages/AdmissionsPage'))
const UGRegistrationPage = safeLazy(() => import('./pages/UGRegistrationPage'))
const PGRegistrationPage = safeLazy(() => import('./pages/PGRegistrationPage'))
const CampusLifePage = safeLazy(() => import('./pages/CampusLifePage'))
const BusRoutesPage = safeLazy(() => import('./pages/BusRoutesPage'))
const LibraryAccessPage = safeLazy(() => import('./pages/LibraryAccessPage'))
const LibraryBooksPage = safeLazy(() => import('./pages/LibraryBooksPage'))
const LibraryJournalsPage = safeLazy(() => import('./pages/LibraryJournalsPage'))
const LibraryMagazinesPage = safeLazy(() => import('./pages/LibraryMagazinesPage'))
const SportsFacultyPage = safeLazy(() => import('./pages/SportsFacultyPage'))
const SportsFacilitiesPage = safeLazy(() => import('./pages/SportsFacilitiesPage'))
const AutonomousPage = safeLazy(() => import('./pages/AutonomousPage'))
const COEPage = safeLazy(() => import('./pages/COEPage'))
const ExamSchedulesPage = safeLazy(() => import('./pages/ExamSchedulesPage'))
const CircularsPage = safeLazy(() => import('./pages/CircularsPage'))
const AboutCOEPage = safeLazy(() => import('./pages/AboutCOEPage'))
const ResearchPage = safeLazy(() => import('./pages/ResearchPage'))
const ResearchResourcesPage = safeLazy(() => import('./pages/ResearchResourcesPage'))
const PhdSupervisorsPage = safeLazy(() => import('./pages/PhdSupervisorsPage'))
const ResearchAreasPage = safeLazy(() => import('./pages/ResearchAreasPage'))
const PhdHoldersPage = safeLazy(() => import('./pages/PhdHoldersPage'))
const FacultyPursuingPhdPage = safeLazy(() => import('./pages/FacultyPursuingPhdPage'))
const PhdGuidedPage = safeLazy(() => import('./pages/PhdGuidedPage'))
const ResearchFacilitiesPage = safeLazy(() => import('./pages/ResearchFacilitiesPage'))
const SponsoredProjectsPage = safeLazy(() => import('./pages/SponsoredProjectsPage'))
const InternationalPublicationsPage = safeLazy(() => import('./pages/InternationalPublicationsPage'))
const MedicalImagingPage = safeLazy(() => import('./pages/MedicalImagingPage'))
const NonIndexedPublicationsPage = safeLazy(() => import('./pages/NonIndexedPublicationsPage'))
const ConferencesPage = safeLazy(() => import('./pages/ConferencesPage'))
const ResearchProposalsPage = safeLazy(() => import('./pages/ResearchProposalsPage'))
const ConsultancyPage = safeLazy(() => import('./pages/ConsultancyPage'))
const EventDetailPage = safeLazy(() => import('./pages/EventDetailPage'))
const LibraryPage = safeLazy(() => import('./pages/LibraryPage'))
const SportsPage = safeLazy(() => import('./pages/SportsPage'))
const SportsDetailPage = safeLazy(() => import('./pages/SportsDetailPage'))
const ClassroomPage = safeLazy(() => import('./pages/ClassroomPage'))
const TourPage = safeLazy(() => import('./pages/TourPage'))
const TransportPage = safeLazy(() => import('./pages/TransportPage'))
const AmenitiesPage = safeLazy(() => import('./pages/AmenitiesPage'))
const InsurancePage = safeLazy(() => import('./pages/InsurancePage'))
const MediaCenterPage = safeLazy(() => import('./pages/MediaCenterPage'))
const EnergyPage = safeLazy(() => import('./pages/EnergyPage'))
const InternetPage = safeLazy(() => import('./pages/InternetPage'))
const StudentLifePage = safeLazy(() => import('./pages/StudentLifePage'))
const AicteIdeaLabPage = safeLazy(() => import('./pages/AicteIdeaLabPage'))
const AicteIdeaLabActivities2025Page = safeLazy(() => import('./pages/AicteIdeaLabActivities2025Page'))
const AicteIdeaLabActivities2024Page = safeLazy(() => import('./pages/AicteIdeaLabActivities2024Page'))
const AicteIdeaLabActivities2023Page = safeLazy(() => import('./pages/AicteIdeaLabActivities2023Page'))
const IStartPage = safeLazy(() => import('./pages/IStartPage'))
const BlogsPage = safeLazy(() => import('./pages/BlogsPage'))
const BlogDetailPage = safeLazy(() => import('./pages/BlogDetailPage'))
const AlumniPage = safeLazy(() => import('./pages/AlumniPage'))
const COEDownloadsPage = safeLazy(() => import('./pages/COEDownloadsPage'))
const IICPage = safeLazy(() => import('./pages/IICPage'))
const IICMembersPage = safeLazy(() => import('./pages/IICMembersPage'))
const StartupTNPage = safeLazy(() => import('./pages/StartupTNPage'))
const MSMEBIPage = safeLazy(() => import('./pages/MSMEBIPage'))
const MXIncubatorPage = safeLazy(() => import('./pages/MXIncubatorPage'))
const FlamePage = safeLazy(() => import('./pages/FlamePage'))
const IntecPage = safeLazy(() => import('./pages/IntecPage'))
const EpicsPage = safeLazy(() => import('./pages/EpicsPage'))
const VibesPage = safeLazy(() => import('./pages/VibesPage'))
const PacePage = safeLazy(() => import('./pages/PacePage'))
const AmberzPage = safeLazy(() => import('./pages/AmberzPage'))
const BdbiPage = safeLazy(() => import('./pages/BdbiPage'))
const CegcPage = safeLazy(() => import('./pages/CegcPage'))
const OracleAcademyPage = safeLazy(() => import('./pages/OracleAcademyPage'))
const IeeePage = safeLazy(() => import('./pages/IeeePage'))
const IeeePesPage = safeLazy(() => import('./pages/IeeePesPage'))
const IeeeCsPage = safeLazy(() => import('./pages/IeeeCsPage'))
const SaePage = safeLazy(() => import('./pages/SaePage'))
const SocClubPage = safeLazy(() => import('./pages/SocClubPage'))
const ElderlyChildcarePage = safeLazy(() => import('./pages/ElderlyChildcarePage'))
const AcmPage = safeLazy(() => import('./pages/AcmPage'))
const ScintelPage = safeLazy(() => import('./pages/ScintelPage'))
const HigherEducationAbroadPage = safeLazy(() => import('./pages/HigherEducationAbroadPage'))
const ContinuousMonitoringPage = safeLazy(() => import('./pages/ContinuousMonitoringPage'))
const BusinessInsightsClubPage = safeLazy(() => import('./pages/BusinessInsightsClubPage'))
const HumanResourceManagementClubPage = safeLazy(() => import('./pages/HumanResourceManagementClubPage'))
const SmartOperationsLogisticsClubPage = safeLazy(() => import('./pages/SmartOperationsLogisticsClubPage'))
const EdcCellPage = safeLazy(() => import('./pages/EdcCellPage'))
const WecCellPage = safeLazy(() => import('./pages/WecCellPage'))
const InternalCommitteePage = safeLazy(() => import('./pages/InternalCommitteePage'))
const MmaPage = safeLazy(() => import('./pages/MmaPage'))
const DepartmentAssociationsPage = safeLazy(() => import('./pages/DepartmentAssociationsPage'))
const CommonCentersPage = safeLazy(() => import('./pages/CommonCentersPage'))
const ProfessionalSocietyPage = safeLazy(() => import('./pages/ProfessionalSocietyPage'))
const TechnicalClubsPage = safeLazy(() => import('./pages/TechnicalClubsPage'))
const ExtraCurricularPage = safeLazy(() => import('./pages/ExtraCurricularPage'))
const IctactPage = safeLazy(() => import('./pages/IctactPage'))
const HigherEducationIndiaPage = safeLazy(() => import('./pages/HigherEducationIndiaPage'))
const CorporateContestCellPage = safeLazy(() => import('./pages/CorporateContestCellPage'))
const SdvClubPage = safeLazy(() => import('./pages/SdvClubPage'))
const CodewarePage = safeLazy(() => import('./pages/CodewarePage'))
const CiscoAcademyPage = safeLazy(() => import('./pages/CiscoAcademyPage'))
const IeiAidsPage = safeLazy(() => import('./pages/IeiAidsPage'))
const GrievancePage = safeLazy(() => import('./pages/GrievancePage'))




// Simple Loading Fallback
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh] text-[#224292]">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className="w-12 h-12 border-4 border-[#ffc107] border-t-transparent rounded-full"
    />
  </div>
)

function App() {
  const [loading, setLoading] = useState(true)
  const [layoutMounted, setLayoutMounted] = useState(false)
  const location = useLocation()
  
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  // Global Admissions Popup
  const [showGlobalPopup, setShowGlobalPopup] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // Show after 1 second on every load (removed sessionStorage for easier verification)
    const timer = setTimeout(() => {
      setShowGlobalPopup(true)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleClosePopup = () => {
    setShowGlobalPopup(false)
  }

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        setLayoutMounted(true)
      }, 800) // Match the 0.8s preloader exit transition
      return () => clearTimeout(timer)
    }
  }, [loading])

  useEffect(() => {
    if (!layoutMounted) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [layoutMounted])

  useEffect(() => {
    // Force documentElement to visible overflow to prevent scroll-locking issues
    document.documentElement.style.overflowX = 'visible';
    document.documentElement.style.height = 'initial';
  }, [])

  useEffect(() => {
    // Deactivate Lenis completely to ensure native browser scrolling works on all viewports and avoids scroll-lock bugs
    return;
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1,
      smoothTouch: false,
      infinite: false,
    })

    window.lenis = lenis

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    // Globally intercept window.scrollTo and Element.prototype.scrollIntoView when Lenis is running
    const originalScrollTo = window.scrollTo
    window.scrollTo = (optionsOrX, y) => {
      if (typeof optionsOrX === 'object') {
        const { top = 0, behavior } = optionsOrX
        if (behavior === 'smooth') {
          lenis.scrollTo(top, { duration: 0.9 })
        } else {
          lenis.scrollTo(top, { immediate: true })
        }
      } else {
        const topVal = y !== undefined ? y : optionsOrX
        lenis.scrollTo(topVal, { immediate: true })
      }
    }

    const originalScrollIntoView = Element.prototype.scrollIntoView
    Element.prototype.scrollIntoView = function (options) {
      if (options && typeof options === 'object') {
        const { behavior } = options
        if (behavior === 'smooth') {
          lenis.scrollTo(this, { offset: options.block === 'start' ? -120 : 0 })
          return
        }
      }
      originalScrollIntoView.call(this, options)
    }

    return () => {
      lenis.destroy()
      cancelAnimationFrame(rafId)
      window.scrollTo = originalScrollTo
      Element.prototype.scrollIntoView = originalScrollIntoView
      window.lenis = null
    }
  }, [])

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      setTimeout(() => {
        const element = document.getElementById(id)
        if (element) {
          const offset = 120
          const bodyRect = document.body.getBoundingClientRect().top
          const elementRect = element.getBoundingClientRect().top
          const elementPosition = elementRect - bodyRect
          window.scrollTo({
            top: elementPosition - offset,
            behavior: 'smooth'
          })
        }
      }, 100)
    } else {
      setTimeout(() => {
        window.scrollTo(0, 0)
      }, 10)
    }
  }, [location])

  useEffect(() => {
    // Preserves default homepage meta title as requested
    if (location.pathname === '/') {
      document.title = "KIOT | Knowledge Institute of Technology";
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", "Knowledge Institute of Technology (KIOT) - An autonomous institution committed to technical excellence, global placements, and innovative engineering education in Salem.");
      }
      return;
    }

    const staticMeta = {
      "/contact": {
        title: "Contact Us | KIOT Salem",
        desc: "Get in touch with Knowledge Institute of Technology (KIOT) in Salem. Find contact details, location map, and enquiry forms for admissions."
      },
      "/about/about-us": {
        title: "About KIOT | Knowledge Institute of Technology",
        desc: "Learn about KIOT, a leading autonomous engineering college in Salem, Tamil Nadu, committed to technical excellence and placements."
      },
      "/about-us/kiot-faculty-list": {
        title: "KIOT Faculty List | Knowledge Institute of Technology",
        desc: "Meet the experienced faculty, professors, and researchers of Knowledge Institute of Technology (KIOT) Salem across all departments."
      },
      "/about-us/kiot-faculty-list/": {
        title: "KIOT Faculty List | Knowledge Institute of Technology",
        desc: "Meet the experienced faculty, professors, and researchers of Knowledge Institute of Technology (KIOT) Salem across all departments."
      },
      "/about/kiot-faculty-list": {
        title: "KIOT Faculty List | Knowledge Institute of Technology",
        desc: "Meet the experienced faculty, professors, and researchers of Knowledge Institute of Technology (KIOT) Salem across all departments."
      },
      "/about/kiot-faculty-list/": {
        title: "KIOT Faculty List | Knowledge Institute of Technology",
        desc: "Meet the experienced faculty, professors, and researchers of Knowledge Institute of Technology (KIOT) Salem across all departments."
      },
      "/about-us": {
        title: "About KIOT | Knowledge Institute of Technology",
        desc: "Learn about KIOT, a leading autonomous engineering college in Salem, Tamil Nadu, committed to technical excellence and placements."
      },
      "/about/our-values": {
        title: "Vision, Mission & Values | KIOT",
        desc: "Explore the core values, vision, and mission that drive Knowledge Institute of Technology towards academic and engineering excellence."
      },
      "/our-values": {
        title: "Vision, Mission & Values | KIOT",
        desc: "Explore the core values, vision, and mission that drive Knowledge Institute of Technology towards academic and engineering excellence."
      },
      "/about/promoters": {
        title: "Promoters & Founders | KIOT",
        desc: "Meet the visionary promoters and founders of Knowledge Institute of Technology (KIOT) driving quality education in Salem."
      },
      "/promoters": {
        title: "Promoters & Founders | KIOT",
        desc: "Meet the visionary promoters and founders of Knowledge Institute of Technology (KIOT) driving quality education in Salem."
      },
      "/about/leadership": {
        title: "Leadership & Administration | KIOT",
        desc: "Meet the administrative leadership, principal, and heads of departments guiding Knowledge Institute of Technology."
      },
      "/leadership": {
        title: "Leadership & Administration | KIOT",
        desc: "Meet the administrative leadership, principal, and heads of departments guiding Knowledge Institute of Technology."
      },
      "/about/institutional-policies": {
        title: "Institutional Policies | KIOT",
        desc: "Read the guidelines, code of conduct, and institutional policies of Knowledge Institute of Technology for students and faculty."
      },
      "/institutional-policies": {
        title: "Institutional Policies | KIOT",
        desc: "Read the guidelines, code of conduct, and institutional policies of Knowledge Institute of Technology for students and faculty."
      },
      "/about/accreditation-ranking": {
        title: "Accreditations & Rankings | KIOT",
        desc: "Discover KIOT's NAAC accreditations, NBA status, rankings, and certifications highlighting our commitment to quality education."
      },
      "/accreditation-ranking": {
        title: "Accreditations & Rankings | KIOT",
        desc: "Discover KIOT's NAAC accreditations, NBA status, rankings, and certifications highlighting our commitment to quality education."
      },
      "/about/governing-council": {
        title: "Governing Council Members | KIOT",
        desc: "Meet the distinguished academic and industry leaders forming the Governing Council of Knowledge Institute of Technology."
      },
      "/governing-council": {
        title: "Governing Council Members | KIOT",
        desc: "Meet the distinguished academic and industry leaders forming the Governing Council of Knowledge Institute of Technology."
      },
      "/about/college-rules": {
        title: "Rules & Regulations | KIOT Salem",
        desc: "Explore the code of conduct, campus discipline rules, academic guidelines, and college regulations of KIOT Salem."
      },
      "/college-rules": {
        title: "Rules & Regulations | KIOT Salem",
        desc: "Explore the code of conduct, campus discipline rules, academic guidelines, and college regulations of KIOT Salem."
      },
      "/resources/iqac": {
        title: "IQAC Cell | Internal Quality Assurance",
        desc: "Internal Quality Assurance Cell (IQAC) at KIOT ensures continuous improvement in academic and administrative performance."
      },
      "/grievance": {
        title: "Grievance Redressal Cell | KIOT",
        desc: "Submit academic, administrative, anti-ragging, and campus grievances online through the KIOT Grievance Redressal Portal."
      },
      "/grievance-redressal": {
        title: "Grievance Redressal Cell | KIOT",
        desc: "Submit academic, administrative, anti-ragging, and campus grievances online through the KIOT Grievance Redressal Portal."
      },
      "/about/grievance": {
        title: "Grievance Redressal Cell | KIOT",
        desc: "Submit academic, administrative, anti-ragging, and campus grievances online through the KIOT Grievance Redressal Portal."
      },
      "/placements": {
        title: "Placement Cell & Overview | KIOT",
        desc: "Explore placement records, top recruiters, and career development initiatives at Knowledge Institute of Technology, Salem."
      },
      "/placements/placement": {
        title: "Placement Cell & Overview | KIOT",
        desc: "Explore placement records, top recruiters, and career development initiatives at Knowledge Institute of Technology, Salem."
      },
      "/placement-overview": {
        title: "Placement Cell & Overview | KIOT",
        desc: "Explore placement records, top recruiters, and career development initiatives at Knowledge Institute of Technology, Salem."
      },
      "/placements/training": {
        title: "Career Development & Training | KIOT",
        desc: "Learn about training modules, soft skills, aptitude development, and technical coaching for KIOT students."
      },
      "/cdt": {
        title: "Career Development & Training | KIOT",
        desc: "Learn about training modules, soft skills, aptitude development, and technical coaching for KIOT students."
      },
      "/placements/outcomes": {
        title: "Placement Records & Outcomes | KIOT",
        desc: "View the placement achievements, packages, list of placed students, and placement statistics of KIOT."
      },
      "/records": {
        title: "Placement Records & Outcomes | KIOT",
        desc: "View the placement achievements, packages, list of placed students, and placement statistics of KIOT."
      },
      "/outcomes": {
        title: "Placement Records & Outcomes | KIOT",
        desc: "View the placement achievements, packages, list of placed students, and placement statistics of KIOT."
      },
      "/placements/recruitment": {
        title: "Placement Records & Outcomes | KIOT",
        desc: "View the placement achievements, packages, list of placed students, and placement statistics of KIOT."
      },
      "/placements/records": {
        title: "Placement Records & Outcomes | KIOT",
        desc: "View the placement achievements, packages, list of placed students, and placement statistics of KIOT."
      },
      "/recruitment": {
        title: "Recruitment Portal | KIOT Salem",
        desc: "Apply for careers, faculty positions, and student recruitment programs at Knowledge Institute of Technology."
      },
      "/academics/undergraduate": {
        title: "Undergraduate Engineering Programs | KIOT",
        desc: "Explore B.E. and B.Tech undergraduate courses offered by Knowledge Institute of Technology in various engineering branches."
      },
      "/ug-programs": {
        title: "Undergraduate Engineering Programs | KIOT",
        desc: "Explore B.E. and B.Tech undergraduate courses offered by Knowledge Institute of Technology in various engineering branches."
      },
      "/academics/postgraduate": {
        title: "Postgraduate Engineering Programs | KIOT",
        desc: "Discover M.E. postgraduate engineering courses and MBA programs at Knowledge Institute of Technology."
      },
      "/pg-programs": {
        title: "Postgraduate Engineering Programs | KIOT",
        desc: "Discover M.E. postgraduate engineering courses and MBA programs at Knowledge Institute of Technology."
      },
      "/academics/autonomous": {
        title: "Autonomous Regulations & Syllabus | KIOT",
        desc: "View the autonomous academic regulations, curriculum, and course syllabi of Knowledge Institute of Technology."
      },
      "/academics/science-humanities": {
        title: "Science & Humanities | KIOT Salem",
        desc: "Explore the Department of Science & Humanities at Knowledge Institute of Technology (KIOT) Salem, offering core foundation courses in engineering."
      },
      "/autonomous": {
        title: "Autonomous Regulations & Syllabus | KIOT",
        desc: "View the autonomous academic regulations, curriculum, and course syllabi of Knowledge Institute of Technology."
      },
      "/admissions": {
        title: "Admissions 2026-27 | KIOT Salem",
        desc: "Apply for B.E., B.Tech, M.E., and MBA admissions. Find eligibility criteria, application process, and fee details."
      },
      "/admissions/ug-registration": {
        title: "UG Admission Registration | KIOT",
        desc: "Register online for B.E. & B.Tech undergraduate admissions at Knowledge Institute of Technology."
      },
      "/admissions/pg-registration": {
        title: "PG Admission Registration | KIOT",
        desc: "Register online for M.E. and MBA postgraduate admissions at Knowledge Institute of Technology."
      },
      "/research-innovation/research": {
        title: "Research & Development Cell | KIOT",
        desc: "Discover research projects, patents, supervisor details, and funding received by Knowledge Institute of Technology."
      },
      "/research": {
        title: "Research & Development Cell | KIOT",
        desc: "Discover research projects, patents, supervisor details, and funding received by Knowledge Institute of Technology."
      },
      "/research-innovation/aicte-idea-lab": {
        title: "AICTE IDEA Lab | Innovation Center",
        desc: "Explore the state-of-the-art AICTE IDEA Lab at KIOT for hands-on prototyping, design thinking, and product development."
      },
      "/research-innovation/aicte-idea-lab/activities-2025": {
        title: "Activities 2025-26 - AICTE IDEA Lab | KIOT",
        desc: "Details of activities carried out during the Academic Year 2025-2026 at the AICTE IDEA Lab, KIOT."
      },
      "/research-innovation/aicte-idea-lab/activities-2024": {
        title: "Activities 2024-25 - AICTE IDEA Lab | KIOT",
        desc: "Details of activities carried out during the Academic Year 2024-2025 at the AICTE IDEA Lab, KIOT."
      },
      "/research-innovation/aicte-idea-lab/activities-2023": {
        title: "Activities 2023-24 - AICTE IDEA Lab | KIOT",
        desc: "Details of activities carried out during the Academic Year 2023-2024 at the AICTE IDEA Lab, KIOT."
      },
      "/aicte-idea-lab": {
        title: "AICTE IDEA Lab | Innovation Center",
        desc: "Explore the state-of-the-art AICTE IDEA Lab at KIOT for hands-on prototyping, design thinking, and product development."
      },
      "/research-innovation/corporate-contest": {
        title: "Corporate Contest Cell | KIOT",
        desc: "Encourages participation in hackathons, innovation challenges, and competitions at Knowledge Institute of Technology."
      },
      "/research-innovation/istart": {
        title: "iStart Innovation Portal | KIOT",
        desc: "Learn about entrepreneurship support, start-up incubation, and innovation funding opportunities at KIOT Salem."
      },
      "/istart": {
        title: "iStart Innovation Portal | KIOT",
        desc: "Learn about entrepreneurship support, start-up incubation, and innovation funding opportunities at KIOT Salem."
      },
      "/research-innovation/iic": {
        title: "Institution's Innovation Council | KIOT",
        desc: "Explore Innovation activities, entrepreneurship drives, and start-up initiatives managed by IIC at KIOT."
      },
      "/research-innovation/iic/members": {
        title: "IIC Student Members | KIOT",
        desc: "Detailed student list of the Institution's Innovation Council (IIC) members at KIOT."
      },
      "/research-innovation/startuptn": {
        title: "StartupTN Hub | Incubation & Ventures",
        desc: "Discover start-up resources, government schemes, and business incubation support through StartupTN hub at KIOT."
      },
      "/research-innovation/msme-bi": {
        title: "MSME Business Incubator | KIOT",
        desc: "Support for innovative projects, funding schemes, and technology start-ups at MSME Business Incubator in KIOT."
      },
      "/research-innovation/mx-incubator": {
        title: "MX Incubation Center | KIOT Salem",
        desc: "Grow your start-up with mentorship, space, and investor access at MX Incubator in Knowledge Institute of Technology."
      },
      "/exams": {
        title: "Controller of Examinations (COE) | KIOT",
        desc: "Access exams portals, notifications, rules and regulations under the Controller of Examinations at KIOT."
      },
      "/coe": {
        title: "Controller of Examinations (COE) | KIOT",
        desc: "Access exams portals, notifications, rules and regulations under the Controller of Examinations at KIOT."
      },
      "/exams/about-coe": {
        title: "About COE Office | KIOT Salem",
        desc: "Learn about the Controller of Examinations office, evaluation policies, and academic calendars at KIOT."
      },
      "/exams/schedules": {
        title: "Exam Schedules & Timetables | KIOT",
        desc: "View current semester exam schedules, timetables, and seating arrangements for KIOT autonomous examinations."
      },
      "/exams/circulars": {
        title: "Exam Circulars & Notifications | KIOT",
        desc: "Stay updated with exam circulars, fee deadlines, hall ticket downloads, and results notifications at KIOT."
      },
      "/exams/circular": {
        title: "Exam Circulars & Notifications | KIOT",
        desc: "Stay updated with exam circulars, fee deadlines, hall ticket downloads, and results notifications at KIOT."
      },
      "/exams/downloads": {
        title: "COE Downloads & Forms | KIOT",
        desc: "Download application forms for revaluation, transcripts, duplicate marksheets, and COE documents at KIOT."
      },
      "/campus-life": {
        title: "Campus Life & Facilities | KIOT Salem",
        desc: "Explore campus infrastructure, hostels, smart classrooms, transport, green initiatives, and amenities at KIOT."
      },
      "/resources/campus-life": {
        title: "Campus Life & Facilities | KIOT Salem",
        desc: "Explore campus infrastructure, hostels, smart classrooms, transport, green initiatives, and amenities at KIOT."
      },
      "/campus-life/library": {
        title: "Central Library & Resources | KIOT",
        desc: "Access digital library, online journals, books, publications, and study spaces at KIOT Central Library."
      },
      "/campus-life/sports": {
        title: "Sports & Physical Education | KIOT",
        desc: "Discover sports achievements, indoor/outdoor sports facilities, gymnasiums, and athletic events at KIOT."
      },
      "/campus-life/classroom": {
        title: "Smart Classrooms & Audio-Visuals | KIOT",
        desc: "Experience smart learning with modern AV equipment, high-speed Wi-Fi, and interactive lecture halls at KIOT."
      },
      "/campus-life/tour": {
        title: "Virtual Campus Tour | KIOT Salem",
        desc: "Take a virtual tour of the KIOT campus. Explore labs, library, hostel, cafeteria, and engineering blocks."
      },
      "/campus-life/transport": {
        title: "Campus Transport & Bus Routes | KIOT",
        desc: "Access KIOT transport facilities, bus routes covering Salem and neighboring districts, and schedules."
      },
      "/campus-life/amenities": {
        title: "Student Amenities & Infrastructure | KIOT",
        desc: "Explore dining halls, cafeteria, medical center, bank ATMs, and daily student amenities at KIOT campus."
      },
      "/campus-life/insurance": {
        title: "Student Insurance Policies | KIOT",
        desc: "Find details about health insurance, safety coverage, and emergency medical policies for KIOT students."
      },
      "/campus-life/media": {
        title: "Media Center & Press Gallery | KIOT",
        desc: "Check latest news, media coverage, newsletters, photo galleries, and press releases about KIOT Salem."
      },
      "/campus-life/energy": {
        title: "Energy Initiatives & Solar Power | KIOT",
        desc: "Explore sustainable energy, rooftop solar plants, waste management, and green campus policies at KIOT."
      },
      "/campus-life/internet": {
        title: "Wi-Fi & IT Infrastructure | KIOT",
        desc: "Learn about high-speed internet, campus-wide Wi-Fi, digital servers, and computer laboratories at KIOT."
      },
      "/campus-life/library/access": {
        title: "Library Access & Membership | KIOT",
        desc: "Find library opening hours, borrowing rules, OPAC access, and membership details for KIOT library."
      },
      "/campus-life/library/collections": {
        title: "Library Books Collections | KIOT",
        desc: "Search titles, reference books, encyclopedias, text-books, and reference lists at KIOT library."
      },
      "/campus-life/library/journals": {
        title: "e-Journals & Publications | KIOT Library",
        desc: "Browse IEEE, Springer, Elsevier e-journals and standard print periodicals available at KIOT Library."
      },
      "/campus-life/library/achievements": {
        title: "Library Milestones & Highlights | KIOT",
        desc: "Explore special achievements, NDLI club activities, and digital milestones of KIOT library."
      },
      "/campus-life/sports/faculty": {
        title: "Physical Education Department | KIOT",
        desc: "Meet the physical directors and sports trainers coaching students at Knowledge Institute of Technology."
      },
      "/campus-life/sports/facilities": {
        title: "Sports Infrastructure & Ground | KIOT",
        desc: "Explore basketball courts, cricket turf, football ground, and indoor games facilities at KIOT."
      },
      "/bus-routes": {
        title: "Transport Bus Routes & Stops | KIOT",
        desc: "Find dynamic bus routes, stops, pick-up timings, and transport pass info for KIOT college buses."
      },
      "/resources/student-life": {
        title: "Student Clubs & Activities | KIOT",
        desc: "Discover technical clubs, cultural societies, NSS, NCC, and student development activities at KIOT."
      },
      "/student-life": {
        title: "Student Clubs & Activities | KIOT",
        desc: "Discover technical clubs, cultural societies, NSS, NCC, and student development activities at KIOT."
      },
      "/student-life/department-associations": {
        title: "Department Associations | KIOT",
        desc: "Explore student department associations including FLAME, INTEC, AMBER'Z, SCINTEL, PACE, VIBES, and more at KIOT."
      },
      "/resources/student-life/department-associations": {
        title: "Department Associations | KIOT",
        desc: "Explore student department associations including FLAME, INTEC, AMBER'Z, SCINTEL, PACE, VIBES, and more at KIOT."
      },
      "/student-life/common-centers": {
        title: "College Level Centers & Forums | KIOT",
        desc: "Explore college level centers, competitive exams guidance cell, higher education cells, and forums at KIOT."
      },
      "/resources/student-life/common-centers": {
        title: "College Level Centers & Forums | KIOT",
        desc: "Explore college level centers, competitive exams guidance cell, higher education cells, and forums at KIOT."
      },
      "/student-life/professional-societies": {
        title: "Professional Society Linked Clubs | KIOT",
        desc: "Explore professional society chapters including IEEE, ACM, SAE, CII, ICTACT, ISTE, and more at KIOT."
      },
      "/resources/student-life/professional-societies": {
        title: "Professional Society Linked Clubs | KIOT",
        desc: "Explore professional society chapters including IEEE, ACM, SAE, CII, ICTACT, ISTE, and more at KIOT."
      },
      "/student-life/technical-clubs": {
        title: "Technical & Co-Curricular Clubs | KIOT",
        desc: "Explore technical clubs, robotics, EV, AI, cloud computing, big data, and domain innovation clubs at KIOT."
      },
      "/resources/student-life/technical-clubs": {
        title: "Technical & Co-Curricular Clubs | KIOT",
        desc: "Explore technical clubs, robotics, EV, AI, cloud computing, big data, and domain innovation clubs at KIOT."
      },
      "/student-life/extra-curricular": {
        title: "Extra-Curricular & Social Clubs | KIOT",
        desc: "Explore NSS, YRC, RRC, UBA, Fine Arts, Tamil Mandram, EDC, WEC, and social service clubs at KIOT."
      },
      "/resources/student-life/extra-curricular": {
        title: "Extra-Curricular & Social Clubs | KIOT",
        desc: "Explore NSS, YRC, RRC, UBA, Fine Arts, Tamil Mandram, EDC, WEC, and social service clubs at KIOT."
      },
      "/student-life/ictact": {
        title: "ICT Academy (ICTACT) | KIOT",
        desc: "Explore ICT Academy training, learnathons, youth talks, FDPs, and industry-academia collaborations at KIOT."
      },
      "/resources/student-life/ictact": {
        title: "ICT Academy (ICTACT) | KIOT",
        desc: "Explore ICT Academy training, learnathons, youth talks, FDPs, and industry-academia collaborations at KIOT."
      },
      "/student-life/higher-education-india": {
        title: "Higher Education Cell (India) | KIOT",
        desc: "Explore postgraduate opportunities, GATE/JAM coaching, entrance exam guidance, and higher studies mentorship at KIOT."
      },
      "/resources/student-life/higher-education-india": {
        title: "Higher Education Cell (India) | KIOT",
        desc: "Explore postgraduate opportunities, GATE/JAM coaching, entrance exam guidance, and higher studies mentorship at KIOT."
      },
      "/student-life/corporate-contest-cell": {
        title: "Corporate Contest Cell (CCC) | KIOT",
        desc: "Explore state and national level hackathons, coding contests, corporate competitions, and major achievements by KIOT students."
      },
      "/resources/student-life/corporate-contest-cell": {
        title: "Corporate Contest Cell (CCC) | KIOT",
        desc: "Explore state and national level hackathons, coding contests, corporate competitions, and major achievements by KIOT students."
      },
      "/student-life/sdv-club": {
        title: "Software Defined Vehicles (SDV) Club | KIOT",
        desc: "Explore next-generation automotive technologies, embedded systems, ECU design, CAN/LIN protocols, and ADAS projects at KIOT ECE."
      },
      "/resources/student-life/sdv-club": {
        title: "Software Defined Vehicles (SDV) Club | KIOT",
        desc: "Explore next-generation automotive technologies, embedded systems, ECU design, CAN/LIN protocols, and ADAS projects at KIOT ECE."
      },
      "/student-life/codeware": {
        title: "Codeware Development Club | KIOT",
        desc: "Enhance programming, logical thinking, data structures, algorithms, TechGig coding arenas, and DevOps workshops at KIOT CSE."
      },
      "/resources/student-life/codeware": {
        title: "Codeware Development Club | KIOT",
        desc: "Enhance programming, logical thinking, data structures, algorithms, TechGig coding arenas, and DevOps workshops at KIOT CSE."
      },
      "/student-life/cisco-academy": {
        title: "KIOT CISCO Network Academy | KIOT",
        desc: "Explore CCNA certifications, networking workshops, SD-WAN seminars, virtual internships, and Cisco career guidance at KIOT CSE."
      },
      "/resources/student-life/cisco-academy": {
        title: "KIOT CISCO Network Academy | KIOT",
        desc: "Explore CCNA certifications, networking workshops, SD-WAN seminars, virtual internships, and Cisco career guidance at KIOT CSE."
      },
      "/student-life/flame": {
        title: "FLAME Literary & Fine Arts Club | KIOT",
        desc: "Explore literary activities, debating, public speaking, drawing, and fine arts events by FLAME Club at KIOT."
      },
      "/resources/student-life/flame": {
        title: "FLAME Literary & Fine Arts Club | KIOT",
        desc: "Explore literary activities, debating, public speaking, drawing, and fine arts events by FLAME Club at KIOT."
      },
      "/student-life/bdbi": {
        title: "BDBI Big Data Big Insights Club | KIOT",
        desc: "Explore big data analytics, workshops, hackathons, and intelligence events by BDBI Club at KIOT."
      },
      "/resources/student-life/bdbi": {
        title: "BDBI Big Data Big Insights Club | KIOT",
        desc: "Explore big data analytics, workshops, hackathons, and intelligence events by BDBI Club at KIOT."
      },
      "/student-life/cegc": {
        title: "CEGC Competitive Examinations Guidance Cell | KIOT",
        desc: "Support and coaching for competitive examinations including GATE, UPSC, TNPSC, Banking, and SSC at KIOT."
      },
      "/resources/student-life/cegc": {
        title: "CEGC Competitive Examinations Guidance Cell | KIOT",
        desc: "Support and coaching for competitive examinations including GATE, UPSC, TNPSC, Banking, and SSC at KIOT."
      },
      "/student-life/oracle-academy": {
        title: "KIOT- Oracle Academy | KIOT",
        desc: "Learn database management, Java programming, SQL, and cloud computing certifications at KIOT Oracle Academy."
      },
      "/resources/student-life/oracle-academy": {
        title: "KIOT- Oracle Academy | KIOT",
        desc: "Learn database management, Java programming, SQL, and cloud computing certifications at KIOT Oracle Academy."
      },
      "/student-life/ieee": {
        title: "IEEE Student Branch | KIOT",
        desc: "Explore ECE and electrical engineering projects, Spectrum talks, Robotricks knowledge fests and workshops at IEEE SB KIOT."
      },
      "/resources/student-life/ieee": {
        title: "IEEE Student Branch | KIOT",
        desc: "Explore ECE and electrical engineering projects, Spectrum talks, Robotricks knowledge fests and workshops at IEEE SB KIOT."
      },
      "/student-life/ieee-pes": {
        title: "IEEE PES Power & Energy Society Student Chapter | KIOT",
        desc: "Explore power systems, smart grids, sustainable energy challenges, and energy auditing workshops at IEEE PES KIOT."
      },
      "/resources/student-life/ieee-pes": {
        title: "IEEE PES Power & Energy Society Student Chapter | KIOT",
        desc: "Explore power systems, smart grids, sustainable energy challenges, and energy auditing workshops at IEEE PES KIOT."
      },
      "/student-life/ieee-cs": {
        title: "IEEE Computer Society Student Branch Chapter | KIOT",
        desc: "Explore workshops, HackNova, Campus Coders League, alumni talks, and computing initiatives by IEEE Computer Society Student Branch Chapter at KIOT."
      },
      "/resources/student-life/ieee-cs": {
        title: "IEEE Computer Society Student Branch Chapter | KIOT",
        desc: "Explore workshops, HackNova, Campus Coders League, alumni talks, and computing initiatives by IEEE Computer Society Student Branch Chapter at KIOT."
      },
      "/student-life/sae": {
        title: "SAE Collegiate Club | KIOT",
        desc: "Explore vehicle design challenges, electric karts, mini-bike fabrications, and drone modeling under SAE Collegiate Club at KIOT."
      },
      "/resources/student-life/sae": {
        title: "SAE Collegiate Club | KIOT",
        desc: "Explore vehicle design challenges, electric karts, mini-bike fabrications, and drone modeling under SAE Collegiate Club at KIOT."
      },
      "/student-life/soc-club": {
        title: "System on Chip (SoC) Club | KIOT",
        desc: "Learn semiconductor design, CMOS VLSI, FPGA boards programming, and digital circuits simulation at SoC Club KIOT."
      },
      "/resources/student-life/soc-club": {
        title: "System on Chip (SoC) Club | KIOT",
        desc: "Learn semiconductor design, CMOS VLSI, FPGA boards programming, and digital circuits simulation at SoC Club KIOT."
      },
      "/student-life/elderly-childcare": {
        title: "Technology for Elderlycare and Childcare Club | KIOT",
        desc: "Explore IoT based elderly fall detection systems, smart child safety alerts, and pediatric autism assistant systems at KIOT."
      },
      "/resources/student-life/elderly-childcare": {
        title: "Technology for Elderlycare and Childcare Club | KIOT",
        desc: "Explore IoT based elderly fall detection systems, smart child safety alerts, and pediatric autism assistant systems at KIOT."
      },
      "/student-life/continuous-monitoring": {
        title: "Technology for Continuous Monitoring Club | KIOT",
        desc: "Explore smart environment analytics, pollutant tracking, and cold chain monitoring using smart technologies under CSBS at KIOT."
      },
      "/resources/student-life/continuous-monitoring": {
        title: "Technology for Continuous Monitoring Club | KIOT",
        desc: "Explore smart environment analytics, pollutant tracking, and cold chain monitoring using smart technologies under CSBS at KIOT."
      },
      "/student-life/acm": {
        title: "ACF (ACM) Student Chapter | KIOT",
        desc: "Fostering advanced coding thinking, Raspberry Pi workshops, database contests, and IoT hardware seminars under ACM Student Chapter at KIOT."
      },
      "/resources/student-life/acm": {
        title: "ACF (ACM) Student Chapter | KIOT",
        desc: "Fostering advanced coding thinking, Raspberry Pi workshops, database contests, and IoT hardware seminars under ACM Student Chapter at KIOT."
      },
      "/student-life/higher-education-abroad": {
        title: "Higher Education Cell (Abroad) | KIOT",
        desc: "Find information on foreign university admissions, scholarships, IELTS/TOEFL/GRE prep, and counseling services at KIOT."
      },
      "/resources/student-life/higher-education-abroad": {
        title: "Higher Education Cell (Abroad) | KIOT",
        desc: "Find information on foreign university admissions, scholarships, IELTS/TOEFL/GRE prep, and counseling services at KIOT."
      },
      "/student-life/intec": {
        title: "INTEC ECE Association | KIOT",
        desc: "Association of Electronics & Communication Engineers (INTEC) promoting technical workshops, symposia, and VLSI design at KIOT."
      },
      "/resources/student-life/intec": {
        title: "INTEC ECE Association | KIOT",
        desc: "Association of Electronics & Communication Engineers (INTEC) promoting technical workshops, symposia, and VLSI design at KIOT."
      },
      "/student-life/epics": {
        title: "EPICS Department Association | KIOT",
        desc: "Enterprising Professionals in Integrated Circuits and Software association at Knowledge Institute of Technology."
      },
      "/resources/student-life/epics": {
        title: "EPICS Department Association | KIOT",
        desc: "Enterprising Professionals in Integrated Circuits and Software association at Knowledge Institute of Technology."
      },
      "/student-life/vibes": {
        title: "VIBES Cultural & Dance Club | KIOT",
        desc: "Discover cultural events, music bands, traditional festivals, and dance achievements by VIBES club."
      },
      "/resources/student-life/vibes": {
        title: "VIBES Cultural & Dance Club | KIOT",
        desc: "Discover cultural events, music bands, traditional festivals, and dance achievements by VIBES club."
      },
      "/student-life/pace": {
        title: "PACE Professional Association | KIOT",
        desc: "Participate in leadership summits, business plans, and corporate skills training by PACE association at KIOT."
      },
      "/resources/student-life/pace": {
        title: "PACE Professional Association | KIOT",
        desc: "Participate in leadership summits, business plans, and corporate skills training by PACE association at KIOT."
      },
      "/student-life/amberz": {
        title: "AMBER'Z EEE Association | KIOT",
        desc: "Association of Electrical & Electronics Engineers (AMBER'Z) promoting energy innovations, circuits, and technical projects at KIOT."
      },
      "/resources/student-life/amberz": {
        title: "AMBER'Z EEE Association | KIOT",
        desc: "Association of Electrical & Electronics Engineers (AMBER'Z) promoting energy innovations, circuits, and technical projects at KIOT."
      },
      "/student-life/business-insights-club": {
        title: "Business Insights Club | MBA | KIOT",
        desc: "Explore Business Insights Club activities, International Talk Series, experiential learning, and MBA student initiatives at KIOT."
      },
      "/resources/student-life/business-insights-club": {
        title: "Business Insights Club | MBA | KIOT",
        desc: "Explore Business Insights Club activities, International Talk Series, experiential learning, and MBA student initiatives at KIOT."
      },
      "/student-life/hr-management-club": {
        title: "Human Resource Management Club | MBA | KIOT",
        desc: "Explore Human Resource Management Club activities, expert talks, workshops, and HR student initiatives at KIOT."
      },
      "/resources/student-life/hr-management-club": {
        title: "Human Resource Management Club | MBA | KIOT",
        desc: "Explore Human Resource Management Club activities, expert talks, workshops, and HR student initiatives at KIOT."
      },
      "/student-life/smart-operations-logistics-club": {
        title: "Smart Operations and Logistics Club | MBA | KIOT",
        desc: "Explore Smart Operations and Logistics Club activities, supply chain workshops, guest lectures, and MBA student initiatives at KIOT."
      },
      "/resources/student-life/smart-operations-logistics-club": {
        title: "Smart Operations and Logistics Club | MBA | KIOT",
        desc: "Explore Smart Operations and Logistics Club activities, supply chain workshops, guest lectures, and MBA student initiatives at KIOT."
      },
      "/student-life/edc-cell": {
        title: "Entrepreneurship Development Cell (EDC-SEED) | KIOT",
        desc: "Explore EDC Cell activities, startup workshops, MSME seminars, and student entrepreneurship initiatives at KIOT."
      },
      "/resources/student-life/edc-cell": {
        title: "Entrepreneurship Development Cell (EDC-SEED) | KIOT",
        desc: "Explore EDC Cell activities, startup workshops, MSME seminars, and student entrepreneurship initiatives at KIOT."
      },
      "/student-life/mma-salem": {
        title: "Madras Management Association (MMA) – Salem | KIOT",
        desc: "Explore Madras Management Association (MMA) Salem Student Chapter activities, convention competitions, and business leadership events at KIOT."
      },
      "/resources/student-life/mma-salem": {
        title: "Madras Management Association (MMA) – Salem | KIOT",
        desc: "Explore Madras Management Association (MMA) Salem Student Chapter activities, convention competitions, and business leadership events at KIOT."
      },
      "/student-life/professional-societies": {
        title: "Professional Society Linked Clubs | KIOT Salem",
        desc: "Explore 20 Professional Society Linked Clubs at KIOT including IEEE, SAE, ISTE, IEI, ISHRAE, CII, SPC, and ICT Academy."
      },
      "/resources/student-life/professional-societies": {
        title: "Professional Society Linked Clubs | KIOT Salem",
        desc: "Explore 20 Professional Society Linked Clubs at KIOT including IEEE, SAE, ISTE, IEI, ISHRAE, CII, SPC, and ICT Academy."
      },
      "/student-life/iei-aids": {
        title: "IEI Students Chapter (AI&DS) | KIOT Salem",
        desc: "The Institution of Engineers (India) IEI Students' Chapter for the Department of Artificial Intelligence and Data Science at KIOT."
      },
      "/resources/student-life/iei-aids": {
        title: "IEI Students Chapter (AI&DS) | KIOT Salem",
        desc: "The Institution of Engineers (India) IEI Students' Chapter for the Department of Artificial Intelligence and Data Science at KIOT."
      },
      "/resources/alumni": {
        title: "Alumni Network & Portal | KIOT Salem",
        desc: "Connect with global KIOT alumni. Join alumni chapters, mentorship programs, and annual meets."
      },
      "/alumni": {
        title: "Alumni Network & Portal | KIOT Salem",
        desc: "Connect with global KIOT alumni. Join alumni chapters, mentorship programs, and annual meets."
      },
      "/blogs": {
        title: "KIOT Blogs & Articles Portal",
        desc: "Read the latest articles, academic insights, technical innovations, and stories written by KIOT faculty & students."
      },
      "/resources/blogs": {
        title: "KIOT Blogs & Articles Portal",
        desc: "Read the latest articles, academic insights, technical innovations, and stories written by KIOT faculty & students."
      },
      "/events": {
        title: "KIOT Events & Conferences Agenda",
        desc: "Stay updated with technical symposiums, workshops, guest lectures, and cultural events at KIOT Salem."
      },
      "/student-life/scintel": {
        title: "SCINTEL CSE Association | KIOT",
        desc: "Society of Computer Science & Engineering (SCINTEL) association promoting coding, hackathons, and software innovation at KIOT."
      },
      "/resources/student-life/scintel": {
        title: "SCINTEL CSE Association | KIOT",
        desc: "Society of Computer Science & Engineering (SCINTEL) association promoting coding, hackathons, and software innovation at KIOT."
      },
      "/student-life/wec-cell": {
        title: "Women Empowerment Cell (WEC) | KIOT",
        desc: "Explore activities, health awareness workshops, safety initiatives, and leadership development programs by WEC at KIOT."
      },
      "/student-life/ic": {
        title: "Internal Committee (IC) - POSH Act | KIOT",
        desc: "Learn about the Internal Committee (IC) constituted under the POSH Act 2013 at Knowledge Institute of Technology (KIOT) Salem."
      },
      "/resources/student-life/ic": {
        title: "Internal Committee (IC) - POSH Act | KIOT",
        desc: "Learn about the Internal Committee (IC) constituted under the POSH Act 2013 at Knowledge Institute of Technology (KIOT) Salem."
      },
      "/resources/student-life/wec-cell": {
        title: "Women Empowerment Cell (WEC) | KIOT",
        desc: "Explore activities, health awareness workshops, safety initiatives, and leadership development programs by WEC at KIOT."
      },
      "/resources": {
        title: "Student & Academic Resources | KIOT Salem",
        desc: "Access student life resources, academic associations, digital library, IQAC, and campus portals at KIOT Salem."
      }
    };

    // Normalize path: strip query params, hash, and trailing slashes
    const rawPath = (location.pathname || '/').split('?')[0].split('#')[0];
    const path = (rawPath.length > 1 && rawPath.endsWith('/')) ? rawPath.slice(0, -1) : rawPath;

    // 1. Direct static lookup (exact or case-insensitive)
    let matched = staticMeta[path] || staticMeta[rawPath];
    if (!matched) {
      const lowerPath = path.toLowerCase();
      for (const [routeKey, meta] of Object.entries(staticMeta)) {
        if (routeKey.toLowerCase() === lowerPath) {
          matched = meta;
          break;
        }
      }
    }

    // 2. Dynamic path matching
    if (!matched) {
      if (path.startsWith('/academics/course/') || path.startsWith('/academics/undergraduate/') || path.startsWith('/academics/postgraduate/')) {
        const parts = path.split('/');
        const courseMap = {
          'be-cse': 'B.E. Computer Science and Engineering',
          'be-ece': 'B.E. Electronics and Communication',
          'be-eee': 'B.E. Electrical and Electronics',
          'be-mech': 'B.E. Mechanical Engineering',
          'be-civil': 'B.E. Civil Engineering',
          'btech-it': 'B.Tech Information Technology',
          'btech-aids': 'B.Tech AI and Data Science',
          'btech-csbs': 'B.Tech CS and Business Systems',
          'science-humanities': 'Science and Humanities',
          'mba-general': 'MBA (General)',
          'mba-iev': 'MBA (IEV)',
          'mca': 'MCA'
        };

        if (path.includes('/lab/')) {
          const courseId = parts[3] || '';
          const courseName = courseMap[courseId] || courseId.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
          matched = {
            title: `${courseName} Laboratory Details | KIOT`,
            desc: `Explore advanced laboratory facilities, experiment modules, and research equipment for ${courseName} at KIOT.`
          };
        } else {
          const id = parts[parts.length - 1];
          const courseName = courseMap[id] || id.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
          matched = {
            title: `${courseName} Course Info | KIOT`,
            desc: `Find details about the ${courseName} course at KIOT, including curriculum, syllabus, eligibility, laboratory facilities, and placement stats.`
          };
        }
      } else if (path.startsWith('/department/') || path.startsWith('/students-admitted-department/')) {
        const parts = path.split('/');
        const id = parts[parts.length - 1].toLowerCase();
        const deptNames = {
          'cse': 'Computer Science and Engineering',
          'ece': 'Electronics and Communication',
          'eee': 'Electrical and Electronics',
          'mech': 'Mechanical Engineering',
          'civil': 'Civil Engineering',
          'it': 'Information Technology',
          'aids': 'Artificial Intelligence and Data Science',
          'csbs': 'Computer Science and Business Systems',
          'ecx': 'Computer Science and Design (ECX)',
          'mca': 'MCA',
          'mba': 'MBA'
        };
        const dept = deptNames[id] || id.toUpperCase();
        matched = {
          title: `${dept} Department | KIOT`,
          desc: `Explore the ${dept} department at Knowledge Institute of Technology. Learn about faculty, laboratory labs, syllabus, and student achievements.`
        };
      } else if (path.startsWith('/research/')) {
        const parts = path.split('/');
        const subId = parts[2]?.toLowerCase() || '';
        const deptNames = {
          'cse': 'Computer Science & Engineering',
          'ece': 'Electronics & Communication',
          'eee': 'Electrical & Electronics',
          'mech': 'Mechanical Engineering',
          'civil': 'Civil Engineering',
          'it': 'Information Technology',
          'ecx': 'Computer Science & Design (ECX)'
        };
        const dept = deptNames[subId] || subId.toUpperCase();
        if (parts.length <= 3) {
          matched = {
            title: `${dept} Research & Innovation | KIOT`,
            desc: `Explore research facilities, ongoing sponsored projects, and publications within ${dept} at Knowledge Institute of Technology.`
          };
        } else {
          const sub = parts[parts.length - 1];
          const type = sub.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
          matched = {
            title: `${dept} ${type} | KIOT`,
            desc: `Explore the ${type} and innovation projects within the ${dept} department at Knowledge Institute of Technology, Salem.`
          };
        }
      } else if (path.startsWith('/blog/')) {
        matched = {
          title: "KIOT Blog Post - Read Article",
          desc: "Read this academic and technical article from the Knowledge Institute of Technology (KIOT) community blogs."
        };
      } else if (path.startsWith('/events/')) {
        matched = {
          title: "KIOT Event Details",
          desc: "View details about upcoming and past academic, sports, and cultural events hosted at KIOT Salem."
        };
      } else if (path.startsWith('/campus-life/sports/achievements/')) {
        const parts = path.split('/');
        const sport = parts[parts.length - 1].replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        matched = {
          title: `${sport} Sports Achievements | KIOT`,
          desc: `View dynamic sports awards, championship trophies, and athletic tournament achievements of ${sport} at KIOT students.`
        };
      } else if (path.startsWith('/resources/student-life/') || path.startsWith('/student-life/')) {
        const parts = path.split('/');
        const lastPart = parts[parts.length - 1];
        const categoryName = lastPart.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        matched = {
          title: `${categoryName} | Student Life | KIOT`,
          desc: `Explore ${categoryName} activities, student clubs, associations, and campus events at Knowledge Institute of Technology, Salem.`
        };
      }
    }

    // 3. Fallback: For any valid route not explicitly mapped, derive an SEO title from path segments
    if (!matched) {
      const segments = path.split('/').filter(Boolean);
      if (segments.length > 0) {
        const last = segments[segments.length - 1];
        const formattedTitle = last.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        matched = {
          title: `${formattedTitle} | KIOT Salem`,
          desc: `Explore ${formattedTitle} and academic resources at Knowledge Institute of Technology (KIOT), Salem.`
        };
      } else {
        matched = {
          title: "KIOT | Knowledge Institute of Technology",
          desc: "Knowledge Institute of Technology (KIOT) - An autonomous institution in Salem, Tamil Nadu committed to technical excellence."
        };
      }
    }

    // Apply limits: title < 60 characters, description < 160 characters
    document.title = matched.title.substring(0, 60);
    const descriptionElement = document.querySelector('meta[name="description"]');
    if (descriptionElement) {
      descriptionElement.setAttribute("content", matched.desc.substring(0, 160));
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", matched.title.substring(0, 60));
    
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", matched.desc.substring(0, 160));

  }, [location])

  return (
    <div className="min-h-screen bg-[#FCFDFD] text-[#224292] font-sans selection:bg-[#ffc107]/20">
      
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {layoutMounted && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 0.5 }}
           className="relative"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed top-0 left-0 right-0 h-1 bg-[#ffc107] origin-left z-[9999]"
            style={{ scaleX }}
          />
          
          <Header />

          <main className="pt-[108px] md:pt-[108px] lg:pt-[104px] min-h-screen" id="top">
            <AnimatePresence mode="wait">
              <Suspense fallback={<PageLoader />}>
                <ErrorBoundary>
                  <Routes location={location} key={location.pathname}>
                  <Route path="/" element={<Home />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/about/about-us" element={<AboutUsPage />} />
                  <Route path="/about/our-values" element={<OurValuesPage />} />
                  <Route path="/about/promoters" element={<LeadershipPage />} />
                  <Route path="/about/leadership" element={<HeadOfDepartmentPage />} />
                  <Route path="/about/institutional-policies" element={<GuidelinesPage />} />
                  <Route path="/about/accreditation-ranking" element={<AccreditationPage />} />
                  <Route path="/about/governing-council" element={<GoverningCouncilPage />} />
                  <Route path="/about/college-rules" element={<CollegeRulesPage />} />
                  <Route path="/about/kiot-faculty-list" element={<KiotFacultyListPage />} />
                  <Route path="/about/kiot-faculty-list/" element={<KiotFacultyListPage />} />
                  <Route path="/about-us" element={<AboutUsPage />} />
                  <Route path="/our-values" element={<OurValuesPage />} />
                  <Route path="/promoters" element={<LeadershipPage />} />
                  <Route path="/leadership" element={<HeadOfDepartmentPage />} />
                  <Route path="/institutional-policies" element={<GuidelinesPage />} />
                  <Route path="/accreditation-ranking" element={<AccreditationPage />} />
                  <Route path="/governing-council" element={<GoverningCouncilPage />} />
                  <Route path="/college-rules" element={<CollegeRulesPage />} />
                  <Route path="/about-us/kiot-faculty-list" element={<KiotFacultyListPage />} />
                  <Route path="/about-us/kiot-faculty-list/" element={<KiotFacultyListPage />} />
                  
                  {/* Placement Pages */}
                  <Route path="/placements" element={<UnderConstruction />} />
                  <Route path="/placements/placement" element={<PlacementOverviewPage />} />
                  <Route path="/placements/training" element={<TrainingOverviewPage />} />
                  <Route path="/placements/outcomes" element={<OutcomesOverviewPage />} />
                  <Route path="/placements/recruitment" element={<OutcomesOverviewPage />} />
                  <Route path="/placements/records" element={<OutcomesOverviewPage />} />
                  <Route path="/placement-overview" element={<PlacementOverviewPage />} />
                  <Route path="/cdt" element={<TrainingOverviewPage />} />
                  <Route path="/recruitment" element={<RecruitmentPage />} />
                  <Route path="/records" element={<OutcomesOverviewPage />} />
                  <Route path="/outcomes" element={<OutcomesOverviewPage />} />

                  {/* Academics Pages */}
                  <Route path="/academics/undergraduate" element={<AcademicsPageWrapper />} />
                  <Route path="/academics/postgraduate" element={<AcademicsPageWrapper />} />
                  <Route path="/academics/autonomous" element={<AutonomousPage />} />
                  <Route path="/ug-programs" element={<AcademicsPageWrapper />} />
                  <Route path="/pg-programs" element={<AcademicsPageWrapper />} />
                  <Route path="/academics/course/:courseId" element={<CourseDetailPageWrapper key={location.pathname} />} />
                  <Route path="/academics/undergraduate/:courseId" element={<CourseDetailPageWrapper key={location.pathname} />} />
                  <Route path="/academics/postgraduate/:courseId" element={<CourseDetailPageWrapper key={location.pathname} />} />
                  <Route path="/academics/science-humanities" element={<CourseDetailPageWrapper key={location.pathname} overrides={{ courseId: 'science-humanities' }} />} />
                  <Route path="/academics/course/:courseId/lab/:labIndex" element={<LabDetailPage />} />
                  <Route path="/department/:deptName" element={<DepartmentPage />} />
                  <Route path="/students-admitted-department/:deptName" element={<StudentsAdmittedDepartmentPage />} />

                  <Route path="/admissions" element={<AdmissionsPageWrapper />} />
                  <Route path="/admissions/ug-registration" element={<UGRegistrationPage />} />
                  <Route path="/admissions/pg-registration" element={<PGRegistrationPage />} />
                   <Route path="/research-innovation/research" element={<ResearchPage />} />
                   <Route path="/research" element={<ResearchPage />} />
                   <Route path="/research-innovation/aicte-idea-lab" element={<AicteIdeaLabPage />} />
                   <Route path="/research-innovation/aicte-idea-lab/activities-2025" element={<AicteIdeaLabActivities2025Page />} />
                   <Route path="/research-innovation/aicte-idea-lab/activities-2024" element={<AicteIdeaLabActivities2024Page />} />
                   <Route path="/research-innovation/aicte-idea-lab/activities-2023" element={<AicteIdeaLabActivities2023Page />} />
                   <Route path="/aicte-idea-lab" element={<AicteIdeaLabPage />} />
                   <Route path="/research-innovation/corporate-contest" element={<IICPage />} />
                   <Route path="/research-innovation/istart" element={<IStartPage />} />
                   <Route path="/istart" element={<IStartPage />} />
                   <Route path="/research-innovation/iic" element={<IICPage />} />
                   <Route path="/research-innovation/iic/members" element={<IICMembersPage />} />
                   <Route path="/research-innovation/startuptn" element={<StartupTNPage />} />
                   <Route path="/research-innovation/msme-bi" element={<MSMEBIPage />} />
                   <Route path="/research-innovation/mx-incubator" element={<MXIncubatorPage />} />

                   <Route path="/research/:deptName" element={<ResearchResourcesPage />} />
                   <Route path="/research/:deptName/phd-supervisors" element={<PhdSupervisorsPage />} />
                   <Route path="/research/:deptName/research-areas" element={<ResearchAreasPage />} />
                   <Route path="/research/:deptName/phd-holders" element={<PhdHoldersPage />} />
                   <Route path="/research/:deptName/pursuing-phd" element={<FacultyPursuingPhdPage />} />
                   <Route path="/research/:deptName/guided-scholars" element={<PhdGuidedPage />} />
                   <Route path="/research/:deptName/facilities" element={<ResearchFacilitiesPage />} />
                   <Route path="/research/:deptName/sponsored-projects" element={<SponsoredProjectsPage />} />
                   <Route path="/research/:deptName/international-publications" element={<InternationalPublicationsPage />} />
                   <Route path="/research/:deptName/medical-imaging" element={<MedicalImagingPage />} />
                   <Route path="/research/:deptName/publications-non-indexed" element={<NonIndexedPublicationsPage />} />
                   <Route path="/research/:deptName/conferences" element={<ConferencesPage />} />
                   <Route path="/research/:deptName/research-proposals" element={<ResearchProposalsPage />} />
                   <Route path="/research/:deptName/consultancy" element={<ConsultancyPage />} />
                   <Route path="/resources/iqac" element={<IQACPage />} />
                   <Route path="/resources/campus-life" element={<CampusLifePage />} />
                     <Route path="/resources/student-life" element={<StudentLifePage />} />
                     <Route path="/resources/student-life/:category" element={<StudentLifePage />} />
                    <Route path="/resources/alumni" element={<AlumniPage />} />
                    <Route path="/resources/blogs" element={<BlogsPage />} />
                    <Route path="/resources" element={<UnderConstruction />} />
                  <Route path="/autonomous" element={<AutonomousPage />} />
                  <Route path="/exams" element={<COEPage />} />
                  <Route path="/coe" element={<COEPage />} />
                  <Route path="/exams/about-coe" element={<AboutCOEPage />} />
                  <Route path="/exams/schedules" element={<ExamSchedulesPage />} />
                  <Route path="/exams/circulars" element={<CircularsPage />} />
                  <Route path="/exams/downloads" element={<COEDownloadsPage />} />
                  <Route path="/exams/circular" element={<CircularsPage />} />
                  <Route path="/campus-life" element={<CampusLifePage />} />
              <Route path="/campus-life/library" element={<LibraryPage />} />
              <Route path="/campus-life/sports" element={<SportsPage />} />
              <Route path="/campus-life/sports/achievements/:category" element={<SportsDetailPage />} />
              <Route path="/campus-life/classroom" element={<ClassroomPage />} />
              <Route path="/campus-life/tour" element={<TourPage />} />
              <Route path="/campus-life/transport" element={<TransportPage />} />
              <Route path="/campus-life/amenities" element={<AmenitiesPage />} />
              <Route path="/campus-life/insurance" element={<InsurancePage />} />
              <Route path="/campus-life/media" element={<MediaCenterPage />} />
              <Route path="/campus-life/energy" element={<EnergyPage />} />
              <Route path="/campus-life/internet" element={<InternetPage />} />
                  <Route path="/campus-life/library/access" element={<LibraryAccessPage />} />
                  <Route path="/campus-life/library/collections" element={<LibraryBooksPage />} />
                  <Route path="/campus-life/library/journals" element={<LibraryJournalsPage />} />
                  <Route path="/campus-life/library/achievements" element={<LibraryMagazinesPage />} />
                  <Route path="/campus-life/sports/faculty" element={<SportsFacultyPage />} />
                  <Route path="/campus-life/sports/facilities" element={<SportsFacilitiesPage />} />
                  <Route path="/bus-routes" element={<BusRoutesPage />} />
                  <Route path="/student-life" element={<StudentLifePage />} />
                  <Route path="/student-life/department-associations" element={<DepartmentAssociationsPage />} />
                  <Route path="/resources/student-life/department-associations" element={<DepartmentAssociationsPage />} />
                  <Route path="/student-life/common-centers" element={<CommonCentersPage />} />
                  <Route path="/resources/student-life/common-centers" element={<CommonCentersPage />} />
                  <Route path="/student-life/professional-societies" element={<ProfessionalSocietyPage />} />
                  <Route path="/resources/student-life/professional-societies" element={<ProfessionalSocietyPage />} />
                  <Route path="/student-life/technical-clubs" element={<TechnicalClubsPage />} />
                  <Route path="/resources/student-life/technical-clubs" element={<TechnicalClubsPage />} />
                  <Route path="/student-life/extra-curricular" element={<ExtraCurricularPage />} />
                  <Route path="/resources/student-life/extra-curricular" element={<ExtraCurricularPage />} />
                   <Route path="/student-life/ictact" element={<IctactPage />} />
                  <Route path="/resources/student-life/ictact" element={<IctactPage />} />
                  <Route path="/student-life/iei-aids" element={<IeiAidsPage />} />
                  <Route path="/resources/student-life/iei-aids" element={<IeiAidsPage />} />
                  <Route path="/student-life/higher-education-india" element={<HigherEducationIndiaPage />} />
                  <Route path="/resources/student-life/higher-education-india" element={<HigherEducationIndiaPage />} />
                  <Route path="/student-life/corporate-contest-cell" element={<CorporateContestCellPage />} />
                  <Route path="/resources/student-life/corporate-contest-cell" element={<CorporateContestCellPage />} />
                  <Route path="/student-life/sdv-club" element={<SdvClubPage />} />
                  <Route path="/resources/student-life/sdv-club" element={<SdvClubPage />} />
                  <Route path="/student-life/codeware" element={<CodewarePage />} />
                  <Route path="/resources/student-life/codeware" element={<CodewarePage />} />
                  <Route path="/student-life/cisco-academy" element={<CiscoAcademyPage />} />
                  <Route path="/resources/student-life/cisco-academy" element={<CiscoAcademyPage />} />
                  <Route path="/student-life/flame" element={<FlamePage />} />
                  <Route path="/resources/student-life/flame" element={<FlamePage />} />
                  <Route path="/student-life/intec" element={<IntecPage />} />
                  <Route path="/resources/student-life/intec" element={<IntecPage />} />
                  <Route path="/student-life/epics" element={<EpicsPage />} />
                  <Route path="/resources/student-life/epics" element={<EpicsPage />} />
                  <Route path="/student-life/vibes" element={<VibesPage />} />
                  <Route path="/resources/student-life/vibes" element={<VibesPage />} />
                  <Route path="/student-life/pace" element={<PacePage />} />
                  <Route path="/resources/student-life/pace" element={<PacePage />} />
                  <Route path="/student-life/amberz" element={<AmberzPage />} />
                  <Route path="/resources/student-life/amberz" element={<AmberzPage />} />
                  <Route path="/student-life/bdbi" element={<BdbiPage />} />
                  <Route path="/resources/student-life/bdbi" element={<BdbiPage />} />
                  <Route path="/student-life/cegc" element={<CegcPage />} />
                  <Route path="/resources/student-life/cegc" element={<CegcPage />} />
                  <Route path="/student-life/oracle-academy" element={<OracleAcademyPage />} />
                  <Route path="/resources/student-life/oracle-academy" element={<OracleAcademyPage />} />
                  <Route path="/student-life/ieee" element={<IeeePage />} />
                  <Route path="/resources/student-life/ieee" element={<IeeePage />} />
                  <Route path="/student-life/ieee-pes" element={<IeeePesPage />} />
                  <Route path="/resources/student-life/ieee-pes" element={<IeeePesPage />} />
                  <Route path="/student-life/ieee-cs" element={<IeeeCsPage />} />
                  <Route path="/resources/student-life/ieee-cs" element={<IeeeCsPage />} />
                  <Route path="/student-life/sae" element={<SaePage />} />
                  <Route path="/resources/student-life/sae" element={<SaePage />} />
                  <Route path="/student-life/soc-club" element={<SocClubPage />} />
                  <Route path="/resources/student-life/soc-club" element={<SocClubPage />} />
                  <Route path="/student-life/elderly-childcare" element={<ElderlyChildcarePage />} />
                  <Route path="/resources/student-life/elderly-childcare" element={<ElderlyChildcarePage />} />
                  <Route path="/student-life/continuous-monitoring" element={<ContinuousMonitoringPage />} />
                  <Route path="/resources/student-life/continuous-monitoring" element={<ContinuousMonitoringPage />} />
                  <Route path="/student-life/business-insights-club" element={<BusinessInsightsClubPage />} />
                  <Route path="/resources/student-life/business-insights-club" element={<BusinessInsightsClubPage />} />
                  <Route path="/student-life/hr-management-club" element={<HumanResourceManagementClubPage />} />
                  <Route path="/resources/student-life/hr-management-club" element={<HumanResourceManagementClubPage />} />
                  <Route path="/student-life/smart-operations-logistics-club" element={<SmartOperationsLogisticsClubPage />} />
                  <Route path="/resources/student-life/smart-operations-logistics-club" element={<SmartOperationsLogisticsClubPage />} />
                  <Route path="/student-life/edc-cell" element={<EdcCellPage />} />
                  <Route path="/resources/student-life/edc-cell" element={<EdcCellPage />} />
                  <Route path="/student-life/wec-cell" element={<WecCellPage />} />
                  <Route path="/resources/student-life/wec-cell" element={<WecCellPage />} />
                  <Route path="/student-life/ic" element={<InternalCommitteePage />} />
                  <Route path="/resources/student-life/ic" element={<InternalCommitteePage />} />
                  <Route path="/student-life/mma-salem" element={<MmaPage />} />
                  <Route path="/resources/student-life/mma-salem" element={<MmaPage />} />
                  <Route path="/student-life/acm" element={<AcmPage />} />
                  <Route path="/resources/student-life/acm" element={<AcmPage />} />
                  <Route path="/student-life/scintel" element={<ScintelPage />} />
                  <Route path="/resources/student-life/scintel" element={<ScintelPage />} />
                  <Route path="/student-life/higher-education-abroad" element={<HigherEducationAbroadPage />} />
                  <Route path="/resources/student-life/higher-education-abroad" element={<HigherEducationAbroadPage />} />
                  <Route path="/alumni" element={<AlumniPage />} />
                  <Route path="/grievance" element={<GrievancePage />} />
                  <Route path="/grievance-redressal" element={<GrievancePage />} />
                  <Route path="/about/grievance" element={<GrievancePage />} />
                  <Route path="/blogs" element={<BlogsPage />} />
                  <Route path="/blog/:slug" element={<BlogDetailPage />} />

                  <Route path="/events" element={<EventsPage />} />
                  <Route path="/events/:eventSlug" element={<EventDetailPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </ErrorBoundary>
            </Suspense>
          </AnimatePresence>
          </main>

          <Footer />

          <ScrollToTop />

          <ChatBot />

          {/* ─── GLOBAL ADMISSIONS POPUP - COMPACT VERSION ─── */}
          <AnimatePresence>
            {showGlobalPopup && (
              <motion.div 
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -100, opacity: 0 }}
                className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-[3000] w-[180px] sm:w-[220px] bg-white rounded-xl sm:rounded-2xl shadow-[0_20px_70px_rgba(10,26,63,0.25)] overflow-hidden border border-slate-100 flex flex-col font-graphik"
              >
                <div className="bg-[#224292] p-3 pb-4 sm:p-4 sm:pb-5 flex flex-col items-center text-center relative">
                    <button 
                      onClick={handleClosePopup}
                      className="absolute top-2 right-2 w-6 h-6 sm:top-3 sm:right-3 sm:w-7 sm:h-7 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-[#224292] transition-all z-20"
                    >
                      <X size={12} className="sm:hidden" />
                      <X size={14} className="hidden sm:block" />
                    </button>
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#ffc107] rounded-lg sm:rounded-xl flex items-center justify-center text-[#224292] mb-2 sm:mb-3 shadow-lg relative z-10">
                        <GraduationCap size={16} className="sm:hidden" />
                        <GraduationCap size={20} className="hidden sm:block" />
                    </div>
                    <h2 className="text-white text-[8px] sm:text-[9.5px] font-black uppercase tracking-[0.2em] mb-0.5 sm:mb-1 relative z-10 opacity-80">Admissions</h2>
                    <h3 className="text-white text-xl sm:text-2xl font-black tracking-tighter leading-none relative z-10">2026-27</h3>
                </div>
                <div className="p-3 pt-0 -mt-2 sm:p-4 sm:pt-0 sm:-mt-3 relative z-20">
                    <div className="bg-white rounded-xl sm:rounded-2xl p-2.5 sm:p-3 shadow-xl border border-slate-50 flex flex-col items-center text-center">
                        <p className="text-[#224292] text-[10px] sm:text-[11.5px] font-black leading-tight mb-2 sm:mb-2.5">
                            Applications are now open for all departments.
                        </p>
                        <button 
                          onClick={() => { handleClosePopup(); navigate('/admissions'); }}
                          className="w-full py-2 sm:py-2.5 bg-[#ffc107] text-[#224292] rounded-lg sm:rounded-xl font-black text-[10px] sm:text-[11px] uppercase tracking-[0.1em] hover:bg-[#224292] hover:text-white transition-all shadow-md flex items-center justify-center gap-1.5 sm:gap-2"
                        >
                          Apply Now
                        </button>
                    </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}

export default App
