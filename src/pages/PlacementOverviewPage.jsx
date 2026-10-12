import React from 'react'
import { motion } from 'framer-motion'
import PlacementOverview from '../components/Placements/Overview'
import SEO from '../components/Common/SEO'

const PlacementOverviewPage = () => {
  return (
    <motion.div
       initial={{ opacity: 0 }}
       animate={{ opacity: 1 }}
       exit={{ opacity: 0 }}
    >
       <SEO 
         title="Training & Placements | Top Recruiters & Salary Packages"
         description="Discover placement achievements at KIOT Salem. Over 95% placement consistency with top MNCs like TCS, Infosys, Wipro, Zoho, Virtusa, and high salary packages."
         keywords="KIOT Placements, Salem Placement Records, Top Recruiter KIOT, Engineering Placements Tamil Nadu, Highest Package KIOT"
         breadcrumbs={[
           { name: 'Placements', url: '/placements/placement' }
         ]}
       />
       <PlacementOverview />
    </motion.div>
  )
}

export default PlacementOverviewPage
