/**
 * SEO metadata configurations and Schema.org JSON-LD generators for KIOT
 */

export const SITE_URL = 'https://kiot.ac.in'
export const DEFAULT_OG_IMAGE = 'https://kiot.ac.in/favicon.webp'
export const SITE_NAME = 'Knowledge Institute of Technology (KIOT)'

export const defaultSEO = {
  title: 'Knowledge Institute of Technology | KIOT Salem (Autonomous)',
  description: 'Knowledge Institute of Technology (KIOT) is a premier autonomous engineering and management institution in Salem, NAAC "A" accredited and AICTE approved with top placement records.',
  keywords: 'KIOT Salem, Knowledge Institute of Technology, Autonomous Engineering College, Best Engineering College Salem, Anna University Affiliated, Placements Salem, B.E CSE, B.Tech IT, AI&DS, ECE, EEE, Mechanical, MBA, MCA',
  canonical: SITE_URL,
  ogImage: DEFAULT_OG_IMAGE,
  ogType: 'website'
}

/**
 * Institutional Schema (CollegeOrUniversity / EducationalOrganization)
 */
export const institutionalSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollegeOrUniversity',
  '@id': `${SITE_URL}/#organization`,
  'name': 'Knowledge Institute of Technology',
  'alternateName': ['KIOT', 'KIOT Salem'],
  'url': SITE_URL,
  'logo': `${SITE_URL}/favicon.webp`,
  'image': `${SITE_URL}/favicon.webp`,
  'description': 'A Premier Autonomous Institution for Engineering and Management Excellence in Salem, Tamil Nadu, affiliated to Anna University and accredited by NAAC with A Grade.',
  'address': {
    '@type': 'PostalAddress',
    'streetAddress': 'KIOT Campus, NH-544, Salem-Kochi Highway, Kakapalayam (PO)',
    'addressLocality': 'Salem',
    'addressRegion': 'Tamil Nadu',
    'postalCode': '637504',
    'addressCountry': 'IN'
  },
  'geo': {
    '@type': 'GeoCoordinates',
    'latitude': '11.6033',
    'longitude': '78.0163'
  },
  'telephone': '+91-427-2433900',
  'email': 'info@kiot.ac.in',
  'sameAs': [
    'https://www.facebook.com/kiot.salem',
    'https://twitter.com/kiotsalem',
    'https://www.linkedin.com/school/knowledge-institute-of-technology',
    'https://www.youtube.com/@kiotsalem'
  ]
}

/**
 * Generate BreadcrumbList Schema
 * @param {Array<{name: string, url: string}>} items 
 */
export const generateBreadcrumbSchema = (items = []) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': SITE_URL
      },
      ...items.map((item, index) => ({
        '@type': 'ListItem',
        'position': index + 2,
        'name': item.name,
        'item': item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`
      }))
    ]
  }
}

/**
 * Generate Course / Academic Program Schema
 */
export const generateCourseSchema = ({ name, description, courseCode, degree, duration = '4 Years' }) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    'name': name,
    'description': description,
    'courseCode': courseCode,
    'educationalCredentialAwarded': degree,
    'timeRequired': duration,
    'provider': {
      '@type': 'CollegeOrUniversity',
      'name': 'Knowledge Institute of Technology (KIOT)',
      'sameAs': SITE_URL
    }
  }
}

/**
 * Generate Event Schema
 */
export const generateEventSchema = ({ name, description, startDate, endDate, location = 'KIOT Campus, Salem', image, isOnline = false }) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    'name': name,
    'description': description,
    'startDate': startDate,
    'endDate': endDate || startDate,
    'eventStatus': 'https://schema.org/EventScheduled',
    'eventAttendanceMode': isOnline ? 'https://schema.org/OnlineEventAttendanceMode' : 'https://schema.org/OfflineEventAttendanceMode',
    'location': isOnline ? {
      '@type': 'VirtualLocation',
      'url': SITE_URL
    } : {
      '@type': 'Place',
      'name': location,
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'Salem',
        'addressRegion': 'Tamil Nadu',
        'addressCountry': 'IN'
      }
    },
    'image': image || DEFAULT_OG_IMAGE,
    'organizer': {
      '@type': 'CollegeOrUniversity',
      'name': 'Knowledge Institute of Technology (KIOT)',
      'url': SITE_URL
    }
  }
}

/**
 * Generate FAQPage Schema
 */
export const generateFAQSchema = (faqs = []) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  }
}
