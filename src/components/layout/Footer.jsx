import { Container } from "react-bootstrap"

export default function Footer() {
  return (
    <footer className="border-top bg-light mt-5">
      <Container className="py-4">
        <p className="small text-muted mb-2">
          TrustQuote is not an insurance company and does not provide insurance advice.
          We connect consumers with licensed insurance agents.
        </p>
        <p className="small text-muted mb-2">
          No government affiliation. No guaranteed approval. Eligibility and availability vary.
        </p>
        <p className="small text-muted mb-0">
          © {new Date().getFullYear()} TrustQuote • Privacy • Terms
        </p>
      </Container>
    </footer>
  )
}
