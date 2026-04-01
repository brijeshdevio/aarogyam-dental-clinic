import { Helmet } from 'react-helmet-async';
import { CLINIC_INFO } from '../constants';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
}

export default function SEO({ 
  title = `${CLINIC_INFO.name} | ${CLINIC_INFO.tagline}`, 
  description = "Best Dental Clinic in Raebareli providing RCT, Dental Implants, Crowns, and Kids Dental Care. Affordable and painless treatments.",
  canonical = "https://aarogyamdentalclinic.com"
}: SEOProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content="https://picsum.photos/seed/dental-clinic/1200/630" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonical} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content="https://picsum.photos/seed/dental-clinic/1200/630" />

      {/* Local SEO Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Dentist",
          "name": CLINIC_INFO.name,
          "image": "https://picsum.photos/seed/dental-clinic/800/600",
          "@id": "",
          "url": canonical,
          "telephone": CLINIC_INFO.phone,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Dr. Khan Complex, J N Hospital, Amawa Rd",
            "addressLocality": "Raebareli",
            "addressRegion": "UP",
            "postalCode": "229316",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 26.2261,
            "longitude": 81.2408
          },
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday"
              ],
              "opens": "09:30",
              "closes": "20:00"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": "Sunday",
              "opens": "10:00",
              "closes": "16:00"
            }
          ]
        })}
      </script>
    </Helmet>
  );
}
