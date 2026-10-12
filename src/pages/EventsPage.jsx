import EventsComponent from '../components/Events/EventsPage'
import { motion } from 'framer-motion'
import SEO from '../components/Common/SEO'

const EventsPage = () => (
  <motion.div
    key="events"
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.4 }}
  >
    <SEO 
      title="Campus Events, Symposia & Workshops"
      description="Stay updated with the latest campus events, national symposiums, hackathons, guest lectures, and cultural festivals happening at KIOT Salem."
      keywords="KIOT Events, Campus Symposiums, Hackathons Salem, Engineering Workshops, KIOT Cultural Fest"
      breadcrumbs={[
        { name: 'Events', url: '/events' }
      ]}
    />
    <EventsComponent />
  </motion.div>
)

export default EventsPage
