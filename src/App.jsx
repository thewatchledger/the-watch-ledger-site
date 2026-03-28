import logo from "./assets/logo.png";

const services = [
  {
    title: "Buy",
    text: "We buy quality pre-owned watches with a clear, efficient process and prompt communication.",
  },
  {
    title: "Sell",
    text: "Available watches are presented with accurate condition notes and a measured, trust-led approach.",
  },
  {
    title: "Source",
    text: "Targeted sourcing support for clients seeking specific Omega, Tudor or Cartier references.",
  },
];

const processSteps = [
  "Carefully sourced stock",
  "Accurate condition reporting",
  "Insured UK shipping",
  "Viewings by appointment",
];

export default function App() {
  return (
    <main className="site">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-logo-wrap">
            <img
              src={logo}
              alt="The Watch Ledger logo"
              className="hero-logo"
            />
          </div>

          <p className="eyebrow">The Watch Ledger</p>

          <h1 className="hero-title">Carefully sourced pre-owned watches.</h1>

          <p className="hero-copy">
            Omega, Tudor and Cartier. London-based, UK-wide shipping. Clear
            provenance, accurate condition reporting, and a measured dealer
            approach.
          </p>

          <div className="hero-actions">
            <a
              href="mailto:sales@thewatchledger.co.uk"
              className="button button-gold"
            >
              Contact Us
            </a>
            <a href="#services" className="button button-outline">
              What We Do
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <p className="section-label">About</p>
            <h2 className="section-title">
              A trust-first approach to modern watch dealing.
            </h2>
          </div>

          <div className="body-copy">
            <p>
              The Watch Ledger specialises in carefully sourced pre-owned Omega,
              Tudor and Cartier watches. Our focus is on clean presentation,
              clear documentation and straightforward UK dealing.
            </p>
            <p>
              Every piece is handled with an emphasis on provenance, accurate
              condition disclosure and a professional buying and selling
              process.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="section section-tight">
        <div className="container cards-grid">
          {services.map((item) => (
            <article className="card" key={item.title}>
              <div className="card-badge">{item.title.charAt(0)}</div>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container process-panel">
          <p className="section-label">Process</p>
          <h2 className="section-title section-title-light">
            Clear, measured and documented.
          </h2>

          <div className="process-grid">
            {processSteps.map((step, index) => (
              <div className="process-card" key={step}>
                <p className="process-number">0{index + 1}</p>
                <p className="process-text">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div>
            <p className="section-label">Contact</p>
            <h2 className="section-title">Get in touch.</h2>
            <p className="body-copy single">
              For buying, selling, or sourcing enquiries, contact The Watch
              Ledger directly by email.
            </p>
          </div>

          <div className="contact-card">
            <div>
              <p className="contact-label">Email</p>
              <a
                className="contact-link"
                href="mailto:sales@thewatchledger.co.uk"
              >
                sales@thewatchledger.co.uk
              </a>
            </div>

            <div>
              <p className="contact-label">Location</p>
              <p>London-based</p>
            </div>

            <div>
              <p className="contact-label">Coverage</p>
              <p>UK-wide shipping</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}