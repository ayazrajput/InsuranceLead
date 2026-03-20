import { Helmet } from "react-helmet-async"
import { useLocation } from "react-router-dom"
import { i18nRouteMap } from "../../utils/i18nRoutes"

export default function Seo({ title, description, schema, faq }) {
  const { pathname } = useLocation()
  const domain = "https://yourdomain.com"

  const isSpanish = pathname.startsWith("/es")

  // Language alternates
  const englishPath = isSpanish ? i18nRouteMap[pathname] : pathname
  const spanishPath = !isSpanish ? i18nRouteMap[pathname] : pathname

  const canonical = `${domain}${pathname}`

  // Build FAQPage schema only when faq is provided and non-empty
  const faqSchema =
    Array.isArray(faq) && faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq
            .filter((x) => x?.q && x?.a)
            .map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
        }
      : null

  return (
    <Helmet htmlAttributes={{ lang: isSpanish ? "es" : "en" }}>
      {/* BASIC */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* HREFLANG */}
      {englishPath && (
        <link rel="alternate" hrefLang="en-us" href={`${domain}${englishPath}`} />
      )}
      {spanishPath && (
        <link rel="alternate" hrefLang="es-us" href={`${domain}${spanishPath}`} />
      )}
      <link
        rel="alternate"
        hrefLang="x-default"
        href={`${domain}/final-expense-insurance`}
      />

      {/* SERVICE/MAIN SCHEMA (if provided) */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}

      {/* FAQ SCHEMA (auto) */}
      {faqSchema && faqSchema.mainEntity?.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      )}
    </Helmet>
  )
}
