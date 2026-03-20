import { Container, Row, Col, Card } from "react-bootstrap"
import Seo from "../../components/seo/Seo"
import FinalExpensePremiumFunnel from "../../components/funnel/FinalExpensePremiumFunnel"
import Header from "../../components/layout/Header"

export default function FinalExpenseSpanish() {
  const phone = "+18885551234"
  const domain = "https://yourdomain.com"
  const canonical = `${domain}/es/seguro-de-gastos-finales`

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Seguro de Gastos Finales – Cotizaciones",
    areaServed: "US",
    serviceType: "Cotizaciones de Seguro de Gastos Finales",
    provider: {
      "@type": "Organization",
      name: "TrustQuote",
      url: domain,
    },
    description:
      "Obtenga cotizaciones de seguro de gastos finales disponibles en su estado. Un agente con licencia local puede ayudarle a revisar opciones asequibles.",
  }

  return (
    <>
    <Seo
  title="Seguro de Gastos Finales | Cotizaciones en Su Estado"
  description="Revise opciones de seguro de gastos finales disponibles en su estado."
  schema={schema}
/>

      <Header />

      {/* HERO */}
      <section className="py-5 bg-light border-bottom">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <span className="badge bg-primary mb-3">
                Seguro de Gastos Finales
              </span>

              <h1 className="fw-bold display-5">
                Cotizaciones de Seguro de Gastos Finales en Su Estado
              </h1>

              <p className="fs-5 text-muted mt-3">
                El seguro de gastos finales puede ayudar a cubrir costos
                funerarios y otros gastos al final de la vida.
                Un agente con licencia en su área puede ayudarle
                a revisar opciones disponibles según su situación.
              </p>

              <ul className="fs-6 mt-4">
                <li>Diseñado para personas mayores</li>
                <li>Ayuda a reducir la carga financiera a la familia</li>
                <li>Opciones asequibles pueden estar disponibles</li>
                <li>Sin obligación de compra</li>
              </ul>

              <a href={`tel:${phone}`} className="btn btn-success btn-lg mt-4">
                📞 Llame Ahora para Revisar Opciones
              </a>
            </Col>

            <Col lg={6}>
              <FinalExpensePremiumFunnel language="es" />
            </Col>
          </Row>
        </Container>
      </section>

      {/* WHAT IS */}
      <section className="py-5 bg-white">
        <Container>
          <h2 className="fw-bold">¿Qué es el Seguro de Gastos Finales?</h2>

          <p className="fs-5 text-muted mt-3">
            El seguro de gastos finales es un tipo de seguro de vida
            diseñado para ayudar a cubrir gastos funerarios,
            entierro, cremación y otras facturas finales.
          </p>

          <p className="fs-5 text-muted">
            La disponibilidad y el costo dependen de la edad,
            el estado de salud y las regulaciones estatales.
            Hablar con un agente con licencia puede ayudarle
            a entender qué opciones podrían estar disponibles.
          </p>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-5 bg-primary text-white">
        <Container className="text-center">
          <h2 className="fw-bold">
            ¿Desea Revisar Opciones Asequibles en Su Estado?
          </h2>

          <p className="fs-5 mt-2">
            Revise disponibilidad y opciones con un agente con licencia local.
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
