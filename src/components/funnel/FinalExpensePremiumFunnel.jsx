import { useMemo, useState } from "react"
import { Card, Form, Button, Alert, ProgressBar, Row, Col } from "react-bootstrap"

const US_STATES = [
  { code: "AL", name: "Alabama" }, { code: "AK", name: "Alaska" },
  { code: "AZ", name: "Arizona" }, { code: "AR", name: "Arkansas" },
  { code: "CA", name: "California" }, { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" }, { code: "DE", name: "Delaware" },
  { code: "FL", name: "Florida" }, { code: "GA", name: "Georgia" },
  { code: "HI", name: "Hawaii" }, { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" }, { code: "IN", name: "Indiana" },
  { code: "IA", name: "Iowa" }, { code: "KS", name: "Kansas" },
  { code: "KY", name: "Kentucky" }, { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" }, { code: "MD", name: "Maryland" },
  { code: "MA", name: "Massachusetts" }, { code: "MI", name: "Michigan" },
  { code: "MN", name: "Minnesota" }, { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" }, { code: "MT", name: "Montana" },
  { code: "NE", name: "Nebraska" }, { code: "NV", name: "Nevada" },
  { code: "NH", name: "New Hampshire" }, { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" }, { code: "NY", name: "New York" },
  { code: "NC", name: "North Carolina" }, { code: "ND", name: "North Dakota" },
  { code: "OH", name: "Ohio" }, { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" }, { code: "PA", name: "Pennsylvania" },
  { code: "RI", name: "Rhode Island" }, { code: "SC", name: "South Carolina" },
  { code: "SD", name: "South Dakota" }, { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" }, { code: "UT", name: "Utah" },
  { code: "VT", name: "Vermont" }, { code: "VA", name: "Virginia" },
  { code: "WA", name: "Washington" }, { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" }, { code: "WY", name: "Wyoming" },
]

const onlyDigits = (s) => (s || "").replace(/\D/g, "")
const normalizeZip = (s) => onlyDigits(s).slice(0, 5)
const normalizePhone = (s) => onlyDigits(s).slice(0, 10)

export default function FinalExpensePremiumFunnel({
  vertical = "FINAL_EXPENSE",
  onComplete, // optional callback(payload)
}) {
  const [step, setStep] = useState(1) // 1..5
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [availability, setAvailability] = useState(null) // "available" | "unavailable" | null

  const [data, setData] = useState({
    // Step 1
    age: "",
    state: "",
    zip: "",
    // Step 3
    street: "",
    city: "",
    addressState: "",
    addressZip: "",
    // Step 4
    fullName: "",
    phone: "",
    consent: false,
  })

  const progress = useMemo(() => {
    const pct = Math.round((step / 5) * 100)
    return Math.min(100, Math.max(0, pct))
  }, [step])

  const setField = (name, value) => {
    setData((prev) => ({ ...prev, [name]: value }))
  }

  const validateStep1 = () => {
    const ageNum = Number(data.age)
    if (!data.age || Number.isNaN(ageNum) || ageNum < 18 || ageNum > 100) return "Enter a valid age."
    if (!data.state) return "Select a state."
    if (!data.zip || normalizeZip(data.zip).length !== 5) return "Enter a valid 5-digit ZIP code."
    return ""
  }

  const validateStep3 = () => {
    if (!data.street.trim()) return "Enter street address."
    if (!data.city.trim()) return "Enter city."
    if (!data.addressState) return "Select address state."
    if (!data.addressZip || normalizeZip(data.addressZip).length !== 5) return "Enter a valid 5-digit ZIP code."
    return ""
  }

  const validateStep4 = () => {
    if (!data.fullName.trim()) return "Enter your full name."
    const p = normalizePhone(data.phone)
    if (p.length !== 10) return "Enter a valid 10-digit phone number."
    if (!data.consent) return "Consent is required to continue."
    return ""
  }

  const nextFromStep1 = () => {
    setError("")
    const msg = validateStep1()
    if (msg) return setError(msg)

    setLoading(true)
    setAvailability(null)

    // Simulated availability check (replace with API later)
    setTimeout(() => {
      setLoading(false)
      setAvailability("available")
      setStep(2)
    }, 900)
  }

  const nextFromStep2 = () => {
    setError("")
    if (availability !== "available") {
      return setError("Please try again or call for assistance.")
    }
    // Copy state/zip from step1 into address defaults to reduce typing
    setField("addressState", data.state)
    setField("addressZip", normalizeZip(data.zip))
    setStep(3)
  }

  const nextFromStep3 = () => {
    setError("")
    const msg = validateStep3()
    if (msg) return setError(msg)
    setStep(4)
  }

  const submitFromStep4 = () => {
    setError("")
    const msg = validateStep4()
    if (msg) return setError(msg)

    setLoading(true)

    const payload = {
      vertical,
      lead: {
        age: Number(data.age),
        state: data.state,
        zip: normalizeZip(data.zip),
        address: {
          street: data.street.trim(),
          city: data.city.trim(),
          state: data.addressState,
          zip: normalizeZip(data.addressZip),
        },
        contact: {
          fullName: data.fullName.trim(),
          phone: normalizePhone(data.phone),
        },
        consent: {
          tcpaconsent: true,
          // Later you will add: consentTextVersion, ip, userAgent, timestamp, landingUrl, etc.
        },
      },
    }

    // Simulated submit (replace with API later)
    setTimeout(() => {
      setLoading(false)
      setStep(5)
      if (typeof onComplete === "function") onComplete(payload)
    }, 900)
  }

  const back = () => {
    setError("")
    if (step <= 1) return
    setStep((s) => s - 1)
  }

  return (
    <Card className="shadow-lg border-0">
      <Card.Body className="p-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <div className="fw-bold">Get Quotes (2 minutes)</div>
          <div className="small text-muted">Step {step} of 5</div>
        </div>

        <ProgressBar now={progress} className="mb-3" style={{ height: 10 }} />

        {error && (
          <Alert variant="danger" className="py-2">
            {error}
          </Alert>
        )}

        {/* STEP 1: Eligibility */}
        {step === 1 && (
          <>
            <div className="fw-bold fs-4 mb-2">Check Availability</div>
            <div className="text-muted mb-3">
              Enter basic details to see if options may be available in your area.
            </div>

            <Row className="g-3">
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Age</Form.Label>
                  <Form.Control
                    name="age"
                    type="number"
                    value={data.age}
                    onChange={(e) => setField("age", e.target.value)}
                    placeholder="e.g. 65"
                  />
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label>State</Form.Label>
                  <Form.Select
                    name="state"
                    value={data.state}
                    onChange={(e) => setField("state", e.target.value)}
                  >
                    <option value="">Select</option>
                    {US_STATES.map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label>ZIP Code</Form.Label>
                  <Form.Control
                    name="zip"
                    value={data.zip}
                    onChange={(e) => setField("zip", normalizeZip(e.target.value))}
                    placeholder="e.g. 90210"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Button
              className="w-100 mt-4"
              onClick={nextFromStep1}
              disabled={loading}
            >
              {loading ? "Checking..." : "Check Availability"}
            </Button>

            <div className="small text-muted mt-2">
              No obligation. Availability varies by carrier and eligibility.
            </div>
          </>
        )}

        {/* STEP 2: Availability Result */}
        {step === 2 && (
          <>
            <Alert variant="success">
              ✅ Options may be available in {data.state}. Next step: provide your address to match you with the right agent.
            </Alert>

            <div className="d-flex gap-2">
              <Button variant="outline-secondary" className="w-50" onClick={back}>
                Back
              </Button>
              <Button variant="success" className="w-50" onClick={nextFromStep2}>
                Continue
              </Button>
            </div>

            <div className="small text-muted mt-2">
              We connect consumers with licensed U.S. insurance agents. No guaranteed approval.
            </div>
          </>
        )}

        {/* STEP 3: Address */}
        {step === 3 && (
          <>
            <div className="fw-bold fs-4 mb-2">Your Address</div>
            <div className="text-muted mb-3">
              This helps route your request to a licensed agent who can serve your area.
            </div>

            <Form.Group className="mb-3">
              <Form.Label>Street Address</Form.Label>
              <Form.Control
                name="street"
                value={data.street}
                onChange={(e) => setField("street", e.target.value)}
                placeholder="e.g. 123 Main St"
              />
            </Form.Group>

            <Row className="g-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>City</Form.Label>
                  <Form.Control
                    name="city"
                    value={data.city}
                    onChange={(e) => setField("city", e.target.value)}
                    placeholder="e.g. Miami"
                  />
                </Form.Group>
              </Col>

              <Col md={3}>
                <Form.Group>
                  <Form.Label>State</Form.Label>
                  <Form.Select
                    name="addressState"
                    value={data.addressState}
                    onChange={(e) => setField("addressState", e.target.value)}
                  >
                    <option value="">Select</option>
                    {US_STATES.map((s) => (
                      <option key={s.code} value={s.code}>
                        {s.code}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={3}>
                <Form.Group>
                  <Form.Label>ZIP</Form.Label>
                  <Form.Control
                    name="addressZip"
                    value={data.addressZip}
                    onChange={(e) => setField("addressZip", normalizeZip(e.target.value))}
                    placeholder="e.g. 33101"
                  />
                </Form.Group>
              </Col>
            </Row>

            <div className="d-flex gap-2 mt-4">
              <Button variant="outline-secondary" className="w-50" onClick={back}>
                Back
              </Button>
              <Button className="w-50" onClick={nextFromStep3}>
                Continue
              </Button>
            </div>
          </>
        )}

        {/* STEP 4: Contact + Consent */}
        {step === 4 && (
          <>
            <div className="fw-bold fs-4 mb-2">Contact Details</div>
            <div className="text-muted mb-3">
              A licensed agent may contact you to review options and quotes.
            </div>

            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                name="fullName"
                value={data.fullName}
                onChange={(e) => setField("fullName", e.target.value)}
                placeholder="e.g. John Smith"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                name="phone"
                value={data.phone}
                onChange={(e) => setField("phone", e.target.value)}
                placeholder="e.g. (555) 555-5555"
              />
              <div className="small text-muted mt-1">
                We’ll use this to connect you with a licensed agent.
              </div>
            </Form.Group>

            <Form.Check
              className="mb-3"
              name="consent"
              checked={data.consent}
              onChange={(e) => setField("consent", e.target.checked)}
              label="I agree to be contacted by licensed insurance agents via phone, SMS, or email. Consent is not a condition of purchase."
            />

            <div className="d-flex gap-2">
              <Button variant="outline-secondary" className="w-50" onClick={back}>
                Back
              </Button>
              <Button className="w-50" onClick={submitFromStep4} disabled={loading}>
                {loading ? "Submitting..." : "Request Quotes"}
              </Button>
            </div>
          </>
        )}

        {/* STEP 5: Confirmation */}
        {step === 5 && (
          <>
            <Alert variant="success" className="mb-3">
              🎉 You’re all set. A licensed agent may contact you soon.
            </Alert>
            <div className="text-muted mb-3">
              For faster help, call now.
            </div>
            <a className="btn btn-success w-100" href={`tel:${phone}`}>
              📞 Call Now
            </a>
            <div className="small text-muted mt-2">
              No guaranteed approval. Availability and eligibility vary.
            </div>
          </>
        )}
      </Card.Body>
    </Card>
  )
}
