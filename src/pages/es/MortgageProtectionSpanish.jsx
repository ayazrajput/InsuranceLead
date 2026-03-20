import { Container, Row, Col, Card } from "react-bootstrap"
import Seo from "../../components/seo/Seo"
import FinalExpensePremiumFunnel from "../../components/funnel/FinalExpensePremiumFunnel"
import Header from "../../components/layout/Header"
export default function MortgageProtectionSpanish() {
  const phone = "+18885551234"
  const domain = "https://yourdomain.com"
  const canonical = `${domain}/es/proteccion-hipotecaria`

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Seguro de Protección Hipotecaria – Cotizaciones",
    areaServed: "US",
    serviceType: "Seguro de Protección Hipotecaria",
    provider: {
      "@type": "Organization",
      name: "TrustQuote",
      url: domain,
    },
    description:
      "Revise opciones de seguro de protección hipotecaria disponibles en su estado. Ayude a proteger su hogar y a su familia.",
  }

  return (
    <>
      <Seo
        title="Seguro de Protección Hipotecaria | Ayude a Proteger Su Hogar"
        description="Revise opciones de seguro de protección hipotecaria disponibles en su estado. Un agente con licencia puede ayudarle a revisar opciones."
        canonical={canonical}
        schema={schema}
      />
        <Header />
      {/* HERO */}
      <section className="py-5 bg-light border-bottom">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <span className="badge bg-primary mb-3">
                Protección Hipotecaria
              </span>

              <h1 className="fw-bold display-5">
                Seguro de Protección Hipotecaria para Propietarios
              </h1>

              <p className="fs-5 text-muted mt-3">
                El seguro de protección hipotecaria puede ayudar
                a proteger su hogar y a su familia en caso de fallecimiento
                o eventos inesperados.
              </p>

              <ul className="fs-6 mt-4">
                <li>Diseñado para propietarios de vivienda</li>
                <li>Ayuda a proteger el hogar familiar</li>
                <li>Opciones disponibles según el estado</li>
                <li>Sin obligación</li>
              </ul>

              <a href={`tel:${phone}`} className="btn btn-success btn-lg mt-4">
                📞 Llame para Revisar Opciones
              </a>
            </Col>

            <Col lg={6}>
              <FinalExpensePremiumFunnel language="es" vertical="MORTGAGE" />
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-5 bg-primary text-white">
        <Container className="text-center">
          <h2 className="fw-bold">
            ¿Desea Ayudar a Proteger Su Hogar?
          </h2>

          <p className="fs-5 mt-2">
            Revise opciones disponibles con un agente con licencia local.
          </p>

          <a href={`tel:${phone}`} className="btn btn-light btn-lg mt-3">
            📞 Llame Ahora
          </a>

          <div className="small mt-3">
            Sin obligación • La disponibilidad varía según el estado
          </div>
        </Container>
      </section>
    </>
  )
}
