import { Container, Row, Col } from "react-bootstrap"
import { NavLink, useLocation } from "react-router-dom"

export default function Header() {
  const { pathname } = useLocation()
  const phone = "+18885551234"

  const isSpanish = pathname.startsWith("/es")

  // ROUTE MAP (THIS IS THE FIX)
  const routeMap = {
    "/final-expense-insurance": "/es/seguro-de-gastos-finales",
    "/mortgage-protection-insurance": "/es/proteccion-hipotecaria",
    "/es/seguro-de-gastos-finales": "/final-expense-insurance",
    "/es/proteccion-hipotecaria": "/mortgage-protection-insurance",
  }

  const switchLanguagePath = routeMap[pathname] || "/"

  const isFinalExpense =
    pathname.includes("final-expense") ||
    pathname.includes("gastos-finales")

  const isMortgage =
    pathname.includes("mortgage-protection") ||
    pathname.includes("proteccion-hipotecaria")

  return (
    <header>
      {/* TRUST BAR */}
      <div className="bg-primary text-white py-1">
        <Container className="d-flex justify-content-between small">
          <div>
            {isSpanish
              ? "Atendiendo residentes en Estados Unidos • Sin obligación"
              : "Serving U.S. residents • No obligation"}
          </div>
          <div className="d-none d-md-block">
            {isSpanish
              ? "Asistencia de seguros con licencia"
              : "Licensed insurance assistance"}
          </div>
        </Container>
      </div>

      {/* MAIN HEADER */}
      <div className="bg-white border-bottom shadow-sm">
        <Container className="py-3">
          <Row className="align-items-center">
            {/* BRAND */}
            <Col lg={3} className="text-lg-start text-center mb-3 mb-lg-0">
              <div className="fw-bold fs-3 text-primary">TrustQuote</div>
            </Col>

            {/* PRODUCT BUTTONS */}
            <Col lg={5} className="text-center mb-3 mb-lg-0">
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <NavLink
                  to={
                    isSpanish
                      ? "/es/seguro-de-gastos-finales"
                      : "/final-expense-insurance"
                  }
                  className={`btn fw-semibold px-4 ${
                    isFinalExpense ? "btn-primary" : "btn-outline-primary"
                  }`}
                >
                  {isSpanish
                    ? "Seguro de Gastos Finales"
                    : "Final Expense Insurance"}
                </NavLink>

                <NavLink
                  to={
                    isSpanish
                      ? "/es/proteccion-hipotecaria"
                      : "/mortgage-protection-insurance"
                  }
                  className={`btn fw-semibold px-4 ${
                    isMortgage ? "btn-primary" : "btn-outline-primary"
                  }`}
                >
                  {isSpanish
                    ? "Protección Hipotecaria"
                    : "Mortgage Protection Insurance"}
                </NavLink>
              </div>
            </Col>

            {/* LANGUAGE + PHONE */}
            <Col lg={4} className="text-lg-end text-center">
              <div className="d-flex justify-content-lg-end justify-content-center align-items-center gap-3 flex-wrap">
                {/* LANGUAGE SWITCH */}
                <NavLink
                  to={switchLanguagePath}
                  className="btn btn-light fw-semibold"
                >
                  {isSpanish ? "EN" : "ES"}
                </NavLink>

                {/* PHONE */}
                <div className="text-end">
                  <div className="small text-muted">
                    {isSpanish
                      ? "Hable con un agente con licencia"
                      : "Speak with a licensed agent"}
                  </div>
                  <a
                    href={`tel:${phone}`}
                    className="fw-bold fs-4 text-success text-decoration-none"
                  >
                    📞 (888) 555-1234
                  </a>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </header>
  )
}
