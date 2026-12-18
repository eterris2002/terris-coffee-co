import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Coffee Order");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${topic} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
    );
    window.location.href = `mailto:eterris@terriscoffeeco.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section className="page-hero">
        <div className="container hero-inner">
          <p className="eyebrow">Contact</p>
          <h1>Let&apos;s Talk Coffee.</h1>
          <p className="hero-sub">
            Enquire about home orders, custom grind recommendations, or
            wholesale supply for your business.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Smith"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-topic">Enquiry Type</label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              >
                <option value="Coffee Order">Coffee Order</option>
                <option value="Wholesale / Trade">Wholesale / Trade</option>
                <option value="Roast Recommendation">Roast Recommendation</option>
                <option value="General Question">General Question</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows="5"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us which coffees you're interested in, preferred grind, or wholesale requirements..."
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Send Enquiry
            </button>
          </form>

          <aside className="contact-aside">
            <div className="pillar">
              <h3>Direct Email</h3>
              <p>
                Prefer to email directly? Reach us at{" "}
                <a
                  href="mailto:eterris@terriscoffeeco.com"
                  className="card-link"
                >
                  eterris@terriscoffeeco.com
                </a>
                .
              </p>
            </div>
            <div className="pillar">
              <h3>Wholesale &amp; Cafés</h3>
              <p>
                We roast in flexible batch sizes for cafés, offices, and
                independent stockists across the UK.
              </p>
            </div>
            <div className="pillar">
              <h3>Custom Grinding</h3>
              <p>
                Every coffee is available as whole bean or freshly ground for
                espresso, cafetière, Aeropress, or pour-over.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}