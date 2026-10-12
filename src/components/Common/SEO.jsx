import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { defaultSEO, SITE_URL, DEFAULT_OG_IMAGE, SITE_NAME, institutionalSchema, generateBreadcrumbSchema } from '../../utils/seoData'

/**
 * Reusable SEO Component for React 19 & Client-side SPAs
 * Dynamically updates document title, standard meta tags, Open Graph, Twitter Cards, Canonical links, and JSON-LD schema.
 */
const SEO = ({
  title,
  description,
  keywords,
  canonical,
  ogImage,
  ogType = 'website',
  schema,
  breadcrumbs,
  robots = 'index, follow'
}) => {
  const location = useLocation()

  const fullTitle = title 
    ? (title.toLowerCase().includes('kiot') ? title : `${title} | KIOT Salem`) 
    : defaultSEO.title

  const metaDescription = description || defaultSEO.description
  const metaKeywords = keywords || defaultSEO.keywords
  const canonicalUrl = canonical || `${SITE_URL}${location.pathname}`
  const image = ogImage 
    ? (ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`)
    : DEFAULT_OG_IMAGE

  useEffect(() => {
    // 1. Update Document Title
    document.title = fullTitle

    // Helper to create or update meta tags
    const setMetaTag = (attrName, attrValue, content) => {
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attrName, attrValue)
        document.head.appendChild(element)
      }
      element.setAttribute('content', content || '')
    }

    // 2. Standard Meta Tags
    setMetaTag('name', 'description', metaDescription)
    setMetaTag('name', 'keywords', metaKeywords)
    setMetaTag('name', 'robots', robots)
    setMetaTag('name', 'author', SITE_NAME)

    // 3. Open Graph Tags
    setMetaTag('property', 'og:title', fullTitle)
    setMetaTag('property', 'og:description', metaDescription)
    setMetaTag('property', 'og:url', canonicalUrl)
    setMetaTag('property', 'og:image', image)
    setMetaTag('property', 'og:type', ogType)
    setMetaTag('property', 'og:site_name', SITE_NAME)

    // 4. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image')
    setMetaTag('name', 'twitter:title', fullTitle)
    setMetaTag('name', 'twitter:description', metaDescription)
    setMetaTag('name', 'twitter:image', image)

    // 5. Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.setAttribute('href', canonicalUrl)

    // 6. Structured Data (JSON-LD)
    let schemaScripts = document.querySelectorAll('script[data-seo-schema="true"]')
    schemaScripts.forEach(s => s.remove())

    // Base institutional schema or custom schema
    const schemasToInject = []
    
    // Always include institution schema or custom page schema
    if (schema) {
      if (Array.isArray(schema)) {
        schemasToInject.push(...schema)
      } else {
        schemasToInject.push(schema)
      }
    } else {
      schemasToInject.push(institutionalSchema)
    }

    // Add breadcrumb schema if breadcrumbs array is provided
    if (breadcrumbs && breadcrumbs.length > 0) {
      schemasToInject.push(generateBreadcrumbSchema(breadcrumbs))
    }

    schemasToInject.forEach(data => {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-seo-schema', 'true')
      script.textContent = JSON.stringify(data)
      document.head.appendChild(script)
    })

    return () => {
      // Optional cleanup on unmount if needed
    }
  }, [fullTitle, metaDescription, metaKeywords, canonicalUrl, image, ogType, robots, schema, breadcrumbs])

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonicalUrl} />
      
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={image} />
    </>
  )
}

export default SEO
