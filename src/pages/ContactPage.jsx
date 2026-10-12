import Contact from '../components/Contact/Contact'
import { motion } from 'framer-motion'
import SEO from '../components/Common/SEO'

const ContactPage = () => (
  <motion.div
    key="contact"
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.4 }}
  >
    <SEO 
      title="Contact Us | Campus Location, Helpline & Directions"
      description="Get in touch with Knowledge Institute of Technology (KIOT) Salem. Reach our admissions office, principal's office, placement desk, and view campus route directions."
      keywords="Contact KIOT Salem, KIOT Phone Number, KIOT Email, Campus Location Kakapalayam, KIOT Directions"
      breadcrumbs={[
        { name: 'Contact', url: '/contact' }
      ]}
    />
    <Contact />
  </motion.div>
)

export default ContactPage
