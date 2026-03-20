import { Container, Row, Col, Card } from "react-bootstrap"
import { NavLink } from "react-router-dom"
import Seo from "../../components/seo/Seo"
import FinalExpensePremiumFunnel from "../../components/funnel/FinalExpensePremiumFunnel"
import Header from "../../components/layout/Header"

export default function MortgageProtectionLanding() {
  const phone = "+18885551234"
  const domain = "https://yourdomain.com"
  const canonical = `${domain}/mortgage-protection-insurance`

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Mortgage Protection Insurance Quote Assistance",
    areaServed: "US",
    serviceType: "Mortgage Protection Insurance Quotes",
    provider: { "@type": "Organization", name: "TrustQuote", url: domain },
    description:
      "Review mortgage protection insurance options in your state. Licensed local agents can help homeowners explore affordable coverage options.",
  }
  const faq = [
  {
    q: "Is mortgage protection insurance the same as homeowners insurance?",
    a: "No. Homeowners insurance typically covers the property, while mortgage protection insurance is often considered to help with mortgage-related financial protection.",
  },
  {
    q: "Is approval guaranteed?",
    a: "No. Approval depends on eligibility and underwriting guidelines set by insurance providers.",
  },
  {
    q: "Do I have to purchase insurance?",
    a: "No. There is no obligation to purchase coverage.",
  },
  {
    q: "Why does my state matter?",
    a: "Insurance is regulated by state, so availability, pricing, and eligibility rules can vary by location.",
  },
  {
    q: "What details are commonly used to review options?",
    a: "Common details include state, age, mortgage balance range, and basic contact information. Requirements can vary.",
  },
]


  return (
    <>
      {/* SEO */}
      <Seo
        title="Mortgage Protection Insurance Quotes | Protect Your Home & Family"
        description="Review mortgage protection insurance options in your state. Help protect your home and family by exploring affordable coverage with licensed local agents."
        canonical={canonical}
        schema={schema}
         faq={faq}
      />

      {/* HEADER (same shared header component if you extract later) */}
     <Header />

      {/* HERO + FUNNEL */}
      <section className="py-5 bg-light border-bottom">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <span className="badge bg-primary mb-3">
                Mortgage Protection Insurance
              </span>

              <h1 className="fw-bold display-5">
                Mortgage Protection Insurance to Help Safeguard Your Home
              </h1>

              <p className="fs-5 text-muted mt-3">
                Mortgage protection insurance is designed to help protect your
                home and loved ones by assisting with mortgage payments if the
                unexpected happens. Coverage options vary by state and individual
                circumstances.
              </p>

              <ul className="fs-6 mt-4">
                <li>Designed for homeowners</li>
                <li>Helps protect your family’s home</li>
                <li>Affordable options may be available</li>
                <li>No obligation to purchase</li>
              </ul>

              <a href={`tel:${phone}`} className="btn btn-success btn-lg mt-4">
                📞 Call Now to Review Options
              </a>

              <div className="small text-muted mt-2">
                Availability and eligibility vary by state.
              </div>
            </Col>

            <Col lg={6}>
              {/* Reuse same funnel component, different vertical */}
              <FinalExpensePremiumFunnel vertical="MORTGAGE_PROTECTION" />
            </Col>
          </Row>
        </Container>
      </section>

      {/* TRUST STRIP */}
      <section className="py-4 bg-white border-bottom">
        <Container>
          <Row className="text-center g-3">
            <Col md={4}>
              <h5 className="fw-bold">Homeowner-Focused</h5>
              <p className="text-muted small mb-0">
                Designed for individuals with active mortgages.
              </p>
            </Col>
            <Col md={4}>
              <h5 className="fw-bold">State-Specific Options</h5>
              <p className="text-muted small mb-0">
                Coverage and pricing vary by state.
              </p>
            </Col>
            <Col md={4}>
              <h5 className="fw-bold">Privacy Protected</h5>
              <p className="text-muted small mb-0">
                Your information is handled responsibly.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* WHAT IS MORTGAGE PROTECTION */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={6}>
              <h2 className="fw-bold">
                What Is Mortgage Protection Insurance?
              </h2>

              <p className="fs-5 text-muted mt-3">
                Mortgage protection insurance is a type of life insurance often
                considered by homeowners who want to help ensure their mortgage
                can be managed in the event of death, disability, or illness.
              </p>

              <p className="fs-5 text-muted">
                Coverage amounts, eligibility, and pricing depend on factors such
                as mortgage balance, age, health, and state regulations. Reviewing
                options with a licensed insurance agent can help clarify what may
                be available for your situation.
              </p>
            </Col>

            <Col lg={6}>
              <Card className="shadow-sm border-0">
                <Card.Body>
                  <h5 className="fw-bold mb-3">Common Goals</h5>
                  <ul className="mb-0">
                    <li>Help protect the family home</li>
                    <li>Reduce financial stress on loved ones</li>
                    <li>Assist with mortgage payments</li>
                    <li>Plan ahead responsibly</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* WHY PEOPLE CHOOSE */}
      <section className="py-5 bg-white">
        <Container>
          <h2 className="fw-bold mb-4">
            Why Homeowners Consider Mortgage Protection Insurance
          </h2>

          <Row className="g-4">
            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">Protect the Family Home</h5>
                  <p className="text-muted mb-0">
                    Mortgage protection insurance may help ensure loved ones
                    can remain in the home if the unexpected occurs.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">Peace of Mind</h5>
                  <p className="text-muted mb-0">
                    Many homeowners value the reassurance of knowing their
                    mortgage may be covered during difficult times.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">Flexible Coverage Options</h5>
                  <p className="text-muted mb-0">
                    Options can often be tailored based on mortgage balance,
                    term length, and budget.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">State-Based Availability</h5>
                  <p className="text-muted mb-0">
                    Availability and pricing can differ depending on where
                    you live.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="fw-bold text-center mb-4">
            How to Review Mortgage Protection Options
          </h2>

          <Row className="g-4">
            <Col md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold">1. Check Availability</h5>
                  <p className="text-muted mb-0">
                    Confirm availability based on your state and mortgage details.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold">2. Review Coverage Options</h5>
                  <p className="text-muted mb-0">
                    Explore coverage amounts aligned with your mortgage balance.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold">3. Speak With a Licensed Agent</h5>
                  <p className="text-muted mb-0">
                    A licensed agent can help explain options and answer questions.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <div className="text-center mt-4">
            <a href={`tel:${phone}`} className="btn btn-success btn-lg">
              📞 Call Now to Review Options
            </a>
          </div>
        </Container>
      </section>

      {/* FINAL CTA */}
      <section className="py-5 bg-primary text-white">
        <Container className="text-center">
          <h2 className="fw-bold">
            Ready to Help Protect Your Home?
          </h2>

          <p className="fs-5 mt-2">
            Review mortgage protection insurance options available in your state.
          </p>

          <a href={`tel:${phone}`} className="btn btn-light btn-lg mt-3">
            📞 Call Now to Speak With a Licensed Agent
          </a>

          <div className="small mt-3">
            No obligation • Availability varies by state
          </div>
        </Container>
      </section>

      {/* FOOTER */}
      <footer className="bg-light border-top py-4">
        <Container className="small text-muted">
          <p className="mb-2">
            TrustQuote provides insurance quote assistance and lead generation.
            We are not an insurance carrier and do not issue insurance policies.
          </p>
          <p className="mb-0">
            Coverage availability and pricing vary by state and individual eligibility.
            No guaranteed approval. No government affiliation. TCPA consent required.
          </p>
        </Container>
      </footer>
    </>
  )
}
