import { Link } from "react-router-dom";
import Nex3Logo from "@/components/site/Nex3Logo";

// Same 30-minute booking page used by "Book a Discovery Call" on the home page.
const BOOKING_URL = "https://cal.com/purmehdi/30min";

export default function Nex3Cta() {
  return (
    <section className="nex3-cta" aria-labelledby="nex3-cta-title">
      <div className="nex3-cta__brand">
        <Link className="nex3-cta__logo" to="/" aria-label="NEX3 Inc. home">
          <Nex3Logo animate={false} color="currentColor" testId="blog-cta-logo" />
          <span>Inc.</span>
        </Link>
        <span className="nex3-cta__tag">Advisory · Plan / Build / Hire</span>
      </div>

      <div>
        <p className="nex3-cta__eyebrow">Your next decision</p>
        <h2 className="nex3-cta__title" id="nex3-cta-title">
          Not sure which model fits your business?
        </h2>
        <p className="nex3-cta__text">
          Nex3 helps founders and operators test AI models on their real work, compare speed and cost at their
          scale, and build the agent that fits. No jargon, no hype, no six-month decks.
        </p>
      </div>

      <div className="nex3-cta__actions">
        <a className="nex3-cta__btn nex3-cta__btn--primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          Book a discovery call <span aria-hidden="true">→</span>
        </a>
        <Link className="nex3-cta__btn nex3-cta__btn--ghost" to="/">
          See how we work <span aria-hidden="true">→</span>
        </Link>
        <p className="nex3-cta__note">30 minutes · No commitment</p>
      </div>

      <ol className="nex3-cta__steps">
        <li>
          <b>01</b>Plan the right use case
        </li>
        <li>
          <b>02</b>Build with the right model
        </li>
        <li>
          <b>03</b>Hire for an AI-ready team
        </li>
      </ol>
    </section>
  );
}
