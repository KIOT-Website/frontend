import AboutUs from '../components/AboutUs/AboutUs'
import { motion } from 'framer-motion'
import SEO from '../components/Common/SEO'

const AboutUsPage = () => {
  return (
    <motion.div
      key="aboutUs"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
    >
      <SEO 
        title="About Us | Vision, Mission & Institutional Profile"
        description="Learn about Knowledge Institute of Technology (KIOT) Salem: our vision, mission, academic milestones, leadership, NAAC accreditation, and commitment to student excellence."
        keywords="About KIOT Salem, Knowledge Institute of Technology Profile, Vision Mission KIOT, Engineering Salem, NAAC A Grade College"
        breadcrumbs={[
          { name: 'About KIOT', url: '/about/about-us' }
        ]}
      />
      <AboutUs />
    </motion.div>
  )
}

export default AboutUsPage
