import React from 'react'
import AdmissionsPage from '../components/Admissions/AdmissionsPage'
import SEO from '../components/Common/SEO'

const AdmissionsPageWrapper = () => {
  return (
    <div className="pt-0">
      <SEO 
        title="Admissions 2026-2027 | B.E, B.Tech, M.E, MBA & MCA"
        description="Apply for UG & PG Admissions at Knowledge Institute of Technology (KIOT) Salem. Check eligibility, courses offered, scholarship criteria, and application procedure."
        keywords="KIOT Admissions, Engineering Admission Salem, B.E Admission 2026, MBA Admission Salem, TNEA Counseling KIOT"
        breadcrumbs={[
          { name: 'Admissions', url: '/admissions' }
        ]}
      />
      <AdmissionsPage />
    </div>
  )
}

export default AdmissionsPageWrapper
