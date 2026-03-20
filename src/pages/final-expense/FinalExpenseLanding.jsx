import { Container, Row, Col, Navbar, Nav, Card } from "react-bootstrap"
import { NavLink } from "react-router-dom"
import Seo from "../../components/seo/Seo"
import FinalExpensePremiumFunnel from "../../components/funnel/FinalExpensePremiumFunnel"
import Header from "../../components/layout/Header"

export default function FinalExpenseLanding() {
  const phone = "+18885551234"
  const domain = "https://yourdomain.com"
  const canonical = `${domain}/final-expense-insurance`

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Final Expense Insurance Quote Assistance",
    areaServed: "US",
    serviceType: "Final Expense Insurance Quotes",
    provider: { "@type": "Organization", name: "TrustQuote", url: domain },
    description:
      "Get affordable final expense insurance quotes in your state. A licensed local insurance agent can help review available options. No obligation.",
  }
  const faq = [
  {
    q: "Is approval guaranteed?",
    a: "No. Approval depends on eligibility and underwriting guidelines set by insurance providers.",
  },
  {
    q: "Is this a government program?",
    a: "No. This service is not affiliated with any government agency.",
  },
  {
    q: "Do I have to purchase insurance?",
    a: "No. There is no obligation to purchase coverage.",
  },
  {
    q: "Why does my state matter?",
    a: "Insurance is regulated at the state level, so availability and pricing can vary by location.",
  },
  {
    q: "What information is typically needed to check availability?",
    a: "Common details include age, ZIP code or state, and basic contact information. Requirements can vary.",
  },
]


  return (
    <>
      {/* SEO */}
  <Seo
  title="Affordable Final Expense Insurance Quotes in Your State"
  description="Get affordable final expense insurance quotes in your state. No obligation."
  schema={schema}
  faq={faq}
/>


      {/* HEADER */}



      <Header />
      {/* HERO + FUNNEL */}
      <section className="py-5 bg-light border-bottom">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <span className="badge bg-primary mb-3">Final Expense Insurance</span>

              <h1 className="fw-bold display-5">
                Get Affordable Final Expense Insurance Quotes in Your State
              </h1>

              <p className="fs-5 text-muted mt-3">
                Find coverage options that fit your needs and budget. A licensed insurance
                agent in your local area is the best person to help review available options
                and answer questions.
              </p>

              <ul className="fs-6 mt-4">
                <li>Designed for seniors and retirees</li>
                <li>Helps cover funeral and end-of-life expenses</li>
                <li>Affordable options may be available in your state</li>
                <li>No obligation to purchase</li>
              </ul>

              <a href={`tel:${phone}`} className="btn btn-success btn-lg mt-4">
                📞 Call Now to Review Affordable Quotes
              </a>

              <div className="small text-muted mt-2">
                No guaranteed approval. Eligibility and availability vary by state.
              </div>
            </Col>

            <Col lg={6}>
              <FinalExpensePremiumFunnel />
            </Col>
          </Row>
        </Container>
      </section>

      {/* TRUST STRIP */}
      <section className="py-4 bg-white border-bottom">
        <Container>
          <Row className="text-center g-3">
            <Col md={4}>
              <h5 className="fw-bold mb-1">State-Specific Options</h5>
              <p className="text-muted small mb-0">
                Coverage availability and pricing vary by state.
              </p>
            </Col>
            <Col md={4}>
              <h5 className="fw-bold mb-1">Licensed Local Help</h5>
              <p className="text-muted small mb-0">
                A licensed agent in your area can best assist you.
              </p>
            </Col>
            <Col md={4}>
              <h5 className="fw-bold mb-1">Privacy Protected</h5>
              <p className="text-muted small mb-0">
                Your information is handled responsibly.
              </p>
            </Col>
          </Row>
        </Container>
      </section>
<section className="py-4 bg-white border-bottom">
  <Container>
    <Row className="text-center g-3">
      <Col md={4}>
        <h4 className="fw-bold text-primary mb-0">Nationwide Reach</h4>
        <p className="text-muted small mb-0">
          Serving residents across multiple U.S. states
        </p>
      </Col>

      <Col md={4}>
        <h4 className="fw-bold text-primary mb-0">Daily Requests</h4>
        <p className="text-muted small mb-0">
          Coverage requests reviewed every day
        </p>
      </Col>

      <Col md={4}>
        <h4 className="fw-bold text-primary mb-0">Local Expertise</h4>
        <p className="text-muted small mb-0">
          Licensed agents familiar with state regulations
        </p>
      </Col>
    </Row>
  </Container>
</section>

      {/* WHAT IS FINAL EXPENSE + COMMON USES */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={6}>
              <h2 className="fw-bold">What Is Final Expense Insurance?</h2>

              <p className="fs-5 text-muted mt-3">
                Final expense insurance is a type of life insurance designed to help cover
                funeral costs, burial expenses, and other end-of-life bills. Many people explore
                this coverage to help reduce the financial burden placed on loved ones.
              </p>

              <p className="fs-5 text-muted">
                Eligibility, coverage amounts, and pricing depend on factors such as age,
                lifestyle, and state regulations. Reviewing options with a licensed insurance
                agent can help you better understand what may be available and affordable for you.
              </p>
            </Col>

            <Col lg={6}>
              <Card className="shadow-sm border-0">
                <Card.Body>
                  <h5 className="fw-bold mb-3">Common Uses</h5>
                  <Row className="g-3">
                    <Col sm={6}>
                      <div className="fw-semibold">Funeral & burial</div>
                      <div className="text-muted small">Help with end-of-life costs.</div>
                    </Col>
                    <Col sm={6}>
                      <div className="fw-semibold">Medical bills</div>
                      <div className="text-muted small">Support for final expenses.</div>
                    </Col>
                    <Col sm={6}>
                      <div className="fw-semibold">Small debts</div>
                      <div className="text-muted small">Reduce burden on family.</div>
                    </Col>
                    <Col sm={6}>
                      <div className="fw-semibold">Peace of mind</div>
                      <div className="text-muted small">Plan ahead with confidence.</div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* WHY PEOPLE CHOOSE */}
      <section className="py-5 bg-white">
        <Container>
          <h2 className="fw-bold mb-4">Why Many People Choose Final Expense Insurance</h2>

          <Row className="g-4">
            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">Avoid Financial Stress on Family</h5>
                  <p className="text-muted mb-0">
                    Funeral and burial costs can be unexpected. Final expense coverage may help
                    loved ones avoid sudden financial pressure.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">Simple Coverage Options</h5>
                  <p className="text-muted mb-0">
                    Many people prefer final expense insurance because it’s straightforward and
                    designed specifically for end-of-life expenses.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">State-Based Availability</h5>
                  <p className="text-muted mb-0">
                    Options vary by state. Reviewing what may be available in your state helps set
                    realistic expectations.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">Peace of Mind</h5>
                  <p className="text-muted mb-0">
                    Planning ahead gives many people peace of mind knowing important expenses may
                    be handled.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ELIGIBILITY */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="fw-bold text-center mb-4">Eligibility for Final Expense Insurance</h2>

          <p className="fs-5 text-muted text-center mb-4">
            Eligibility and pricing can vary based on age, state, and lifestyle factors. The
            easiest way to review options is to check availability and speak with a licensed local agent.
          </p>

          <Row className="g-4">
            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">Age Range</h5>
                  <p className="text-muted mb-0">
                    Many options are designed for ages 50–85, though availability can differ by provider and state.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">State Regulations</h5>
                  <p className="text-muted mb-0">
                    Insurance is regulated by state, which can affect availability and pricing.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">Lifestyle Factors</h5>
                  <p className="text-muted mb-0">
                    Tobacco use and other factors may influence eligibility and pricing.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">Coverage Purpose</h5>
                  <p className="text-muted mb-0">
                    Your goals (funeral costs, family support, final bills) help identify suitable options.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* COVERAGE AMOUNTS */}
      <section className="py-5 bg-white">
        <Container>
          <h2 className="fw-bold mb-4">Understanding Final Expense Coverage Amounts</h2>

          <p className="fs-5 text-muted">
            Final expense insurance is typically designed to help with funeral and related costs rather
            than long-term income replacement. The right amount depends on your preferences and expected expenses.
          </p>

          <Row className="g-4 mt-2">
            <Col md={4}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">$5,000 – $10,000</h5>
                  <p className="text-muted mb-0">
                    Often used to help cover basic funeral and burial expenses.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">$10,000 – $20,000</h5>
                  <p className="text-muted mb-0">
                    May help with funeral costs plus additional final bills.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">$20,000+</h5>
                  <p className="text-muted mb-0">
                    Chosen by people who want broader support for final expenses.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <div className="small text-muted mt-3">
            Coverage amounts and pricing vary by provider, eligibility, and state. A licensed agent can help review options.
          </div>
        </Container>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="fw-bold text-center mb-4">How to Review Affordable Final Expense Options</h2>

          <Row className="g-4">
            <Col md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold">1. Check Availability</h5>
                  <p className="text-muted mb-0">
                    Enter basic details to confirm availability in your state.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold">2. Provide Eligibility Details</h5>
                  <p className="text-muted mb-0">
                    Share a few details such as coverage purpose and tobacco use.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold">3. Review Quotes</h5>
                  <p className="text-muted mb-0">
                    A licensed local agent can help review available quote options with you.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <div className="text-center mt-4">
            <a href={`tel:${phone}`} className="btn btn-success btn-lg">
              📞 Call Now to Review Quotes
            </a>
            <div className="small text-muted mt-2">
              No obligation • No guaranteed approval • Availability varies by state
            </div>
          </div>
        </Container>
      </section>
<section className="py-5 bg-white border-top">
  <Container>
    <h2 className="fw-bold mb-4">
      What Happens After You Request Quotes?
    </h2>

    <Row className="g-4">
      <Col md={4}>
        <Card className="shadow-sm h-100">
          <Card.Body>
            <h5 className="fw-bold">Your Request Is Reviewed</h5>
            <p className="text-muted mb-0">
              Your information is reviewed to determine which options may be available
              based on your state and eligibility details.
            </p>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4}>
        <Card className="shadow-sm h-100">
          <Card.Body>
            <h5 className="fw-bold">A Licensed Agent May Contact You</h5>
            <p className="text-muted mb-0">
              A licensed insurance agent familiar with your area may reach out to
              review options and answer questions.
            </p>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4}>
        <Card className="shadow-sm h-100">
          <Card.Body>
            <h5 className="fw-bold">You Decide What’s Next</h5>
            <p className="text-muted mb-0">
              There is no obligation to purchase. You decide whether any option
              makes sense for your situation.
            </p>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  </Container>
</section>

      {/* WHY LOCAL AGENT MATTERS */}
      <section className="py-5 bg-white border-top">
        <Container>
          <h2 className="fw-bold mb-4">Why Speaking With a Licensed Local Agent Matters</h2>

          <Row className="g-4">
            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">State Knowledge</h5>
                  <p className="text-muted mb-0">
                    Licensed local agents understand state-specific rules that can affect eligibility and pricing.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6}>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold">Clear Guidance</h5>
                  <p className="text-muted mb-0">
                    Agents can explain options clearly and answer questions based on your situation.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* STATE AVAILABILITY SEO */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="fw-bold mb-3">Final Expense Insurance Availability by State</h2>

          <p className="fs-5 text-muted">
            Insurance regulations are managed at the state level. This means coverage availability, pricing,
            and eligibility rules can differ depending on where you live.
          </p>

          <p className="fs-5 text-muted">
            Reviewing options with a licensed insurance agent familiar with your state helps ensure you are
            seeing coverage that aligns with local regulations and available providers.
          </p>

          <div className="small text-muted">
            Examples can include differences in age eligibility, minimum coverage amounts, and pricing structures.
          </div>
        </Container>
      </section>

      {/* FINAL STRONG CTA */}
      <section className="py-5 bg-primary text-white">
        <Container className="text-center">
          <h2 className="fw-bold">
            Ready to Review Affordable Final Expense Options in Your State?
          </h2>

          <p className="fs-5 mt-2">
            Check availability in minutes and review options with a licensed local insurance agent.
          </p>

          <a href={`tel:${phone}`} className="btn btn-light btn-lg mt-3">
            📞 Call Now to Review Quotes
          </a>

          <div className="small mt-3">
            No obligation • No guaranteed approval • Availability varies by state
          </div>
        </Container>
      </section>
<section className="py-5 bg-light">
  <Container>
    <h2 className="fw-bold mb-3">
      Our Role in Helping You Review Coverage Options
    </h2>

    <p className="fs-5 text-muted">
      TrustQuote helps individuals explore final expense insurance options
      by making it easier to review availability and request quotes.
      We focus on clear information, privacy, and connecting requests
      to licensed insurance professionals familiar with state-specific rules.
    </p>

    <p className="fs-5 text-muted">
      We are not an insurance carrier and do not issue policies.
      Our goal is to help make the process of reviewing options
      simpler and more transparent.
    </p>
  </Container>
</section>

      {/* FAQ */}
      <section className="py-5 bg-white">
        <Container>
          <h2 className="fw-bold mb-4">Frequently Asked Questions</h2>

          <h5 className="fw-bold">Is approval guaranteed?</h5>
          <p className="text-muted">
            No. Approval depends on eligibility and underwriting guidelines set by insurance providers.
          </p>

          <h5 className="fw-bold mt-3">Is this a government program?</h5>
          <p className="text-muted">
            No. This service is not affiliated with any government agency.
          </p>

          <h5 className="fw-bold mt-3">Do I have to purchase insurance?</h5>
          <p className="text-muted">
            No. There is no obligation to purchase coverage.
          </p>

          <h5 className="fw-bold mt-3">Why does my state matter?</h5>
          <p className="text-muted">
            Insurance is regulated at the state level. Availability and pricing can vary based on location.
          </p>
        </Container>
      </section>

      {/* FOOTER */}
      <footer className="bg-light border-top py-4">
        <Container className="small text-muted">
          <p className="mb-2">
            TrustQuote provides insurance quote assistance and lead generation. We are not an insurance carrier and do not issue insurance policies.
          </p>
          <p className="mb-0">
            Coverage availability and pricing vary by state and individual eligibility. No guaranteed approval.
            No government affiliation. TCPA consent required.
          </p>
        </Container>
      </footer>
    </>
  )
}
