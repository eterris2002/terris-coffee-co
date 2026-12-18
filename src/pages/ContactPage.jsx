export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container hero-inner">
          <p className="eyebrow">Contact</p>
          <h1>Let&apos;s Talk Coffee.</h1>
          <p className="hero-sub">
            Questions about our roasts, placing an order, or setting up a
            wholesale account? Reach out directly and we&apos;ll get back to
            you promptly.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-box">
          <h2>Direct Enquiries</h2>
          <p>
            Email us with the coffees you&apos;re interested in, your preferred
            grind, or wholesale volume requirements.
          </p>
          <a
            href="mailto:eterris@terriscoffeeco.com"
            className="btn btn-primary"
          >
            eterris@terriscoffeeco.com
          </a>
        </div>
      </section>
    </>
  );
}