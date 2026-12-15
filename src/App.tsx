import { useEffect, type CSSProperties } from "react";
import { DiscordIcon, StyleIcon, WhopIcon } from "./components/Icons";
import { site } from "./config/site";

function App() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="header">
        <div className="container header__inner">
          <a className="brand" href="/">
            <img className="brand__logo" src={site.logo} alt="" width={32} height={32} />
            <span className="brand__name">BlackOut <span className="brand__accent">Trades</span></span>
          </a>
          <nav className="nav" aria-label="Primary">
            <a href="#styles">Styles</a>
            <a href="#community">Community</a>
            <a href="#features">Features</a>
            <a href="#faq">FAQ</a>
            <a className="nav__coin" href={site.networkUrl} target="_blank" rel="noopener noreferrer">
              <span className="nav__coin-dot" aria-hidden />
              NETWORK Coin
            </a>
            <a className="btn btn--ghost btn--sm" href={site.discordInvite} target="_blank" rel="noopener noreferrer">
              <DiscordIcon className="btn__icon btn__icon--discord" />
              Discord
            </a>
            <a className="btn btn--primary btn--sm" href={site.whopUrl} target="_blank" rel="noopener noreferrer">
              <WhopIcon className="btn__icon btn__icon--whop" />
              Join on Whop
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero__grid" aria-hidden />
          <div className="hero__glow" aria-hidden />

          <div className="container hero__shell">
            <div className="hero__visual">
              <div className="hero__halo" aria-hidden />
              <img
                className="hero__image"
                src={site.heroImage}
                alt={`${site.name} logo`}
                width={400}
                height={400}
                fetchPriority="high"
              />
            </div>

            <div className="hero__copy">
              <p className="hero__eyebrow">
                <span className="hero__dot" aria-hidden />
                Options · Swings · Crypto
              </p>
              <h1 className="hero__title">
                {site.tagline.split(" ").map((word, i) => (
                  <span key={word} className={i === 2 ? "hero__title-accent" : undefined}>
                    {word}
                  </span>
                ))}
              </h1>
              <p className="hero__lead">{site.description}</p>
              <div className="hero__actions">
                <a className="btn btn--primary btn--lg" href={site.discordInvite} target="_blank" rel="noopener noreferrer">
                  <DiscordIcon className="btn__icon btn__icon--discord" />
                  Join the community
                </a>
                <a className="btn btn--outline btn--lg" href={site.whopUrl} target="_blank" rel="noopener noreferrer">
                  <WhopIcon className="btn__icon btn__icon--whop" />
                  Memberships
                </a>
              </div>
              <ul className="hero__trust">
                <li>Free to join on Discord</li>
                <li>Live market flow</li>
                <li>Cancel anytime on Whop</li>
              </ul>
            </div>
          </div>
        </section>


        <section className="section section--styles" id="styles">
          <div className="container">
            <p className="section__label">How we trade</p>
            <h2 className="section__title">Every timeframe. <span className="text-accent">One edge.</span></h2>
            <p className="section__lead">
              From intraday scalps to the Wheel to long-dated LEAPs — one community, built for traders who want clarity, not chaos.
            </p>
            <ul className="style-grid reveal">
              {site.tradingStyles.map((style, index) => (
                <li key={style.id} className="style-card" style={{ "--i": index } as CSSProperties}>
                  <div className="style-card__top">
                    <span className="style-card__icon">
                      <StyleIcon name={style.icon} />
                    </span>
                    <span className="style-card__index">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <span className="style-card__tag">{style.tag}</span>
                  <h3 className="style-card__title">{style.title}</h3>
                  <p className="style-card__text">{style.description}</p>
                  <dl className="style-card__meta">
                    <div>
                      <dt>Hold</dt>
                      <dd>{style.meta.hold}</dd>
                    </div>
                    <div>
                      <dt>Risk</dt>
                      <dd>{style.meta.risk}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section mission" id="community">
          <div className="container mission__grid">
            <div className="mission__intro">
              <p className="section__label mission__label">The mission</p>
              <h2 className="mission__title">
                A community. <span className="text-accent">Not an alert feed.</span>
              </h2>
              <p className="mission__sub">{site.community.subhead}</p>
              <a className="btn btn--primary btn--lg" href={site.discordInvite} target="_blank" rel="noopener noreferrer">
                <DiscordIcon className="btn__icon btn__icon--discord" />
                Enter Discord
              </a>
            </div>
            <ol className="mission__list reveal">
              {site.community.pillars.map((pillar, index) => (
                <li key={pillar.title} className="mission__item">
                  <span className="mission__num">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="mission__item-title">{pillar.title}</h3>
                    <p className="mission__item-text">{pillar.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="features">
          <div className="container">
            <p className="section__label">Inside the server</p>
            <h2 className="section__title">What you get</h2>
            <p className="section__lead">Everything you need to stay aligned with the market — in one place.</p>
            <ul className="grid reveal">
              {site.features.map((feature, index) => (
                <li key={feature.title} className="card" style={{ "--card-i": index } as CSSProperties}>
                  <h3 className="card__title">{feature.title}</h3>
                  <p className="card__text">{feature.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section section--cta">
          <div className="container cta reveal">
            <p className="section__label">Get started</p>
            <h2 className="cta__title">Ready to plug in?</h2>
            <p className="cta__text">Free on Discord. Go deeper on Whop when you’re ready.</p>
            <div className="cta__actions">
              <a className="btn btn--primary btn--lg" href={site.discordInvite} target="_blank" rel="noopener noreferrer">
                <DiscordIcon className="btn__icon btn__icon--discord" />
                Join Discord
              </a>
              <a className="btn btn--outline btn--lg" href={site.whopUrl} target="_blank" rel="noopener noreferrer">
                <WhopIcon className="btn__icon btn__icon--whop" />
                Go to Whop
              </a>
            </div>
          </div>
        </section>

        <section className="section section--faq" id="faq">
          <div className="container">
            <p className="section__label">Questions</p>
            <h2 className="section__title">FAQ</h2>
            <div className="faq reveal">
              {site.faq.map((item) => (
                <details key={item.question} className="faq__item">
                  <summary className="faq__q">{item.question}</summary>
                  <p className="faq__a">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <p className="footer__brand">{site.name}</p>
          <ul className="footer__links">
            <li><a href="#styles">Styles</a></li>
            <li><a href="#community">Community</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href={site.discordInvite} target="_blank" rel="noopener noreferrer">Discord</a></li>
            <li><a href={site.whopUrl} target="_blank" rel="noopener noreferrer">Whop</a></li>
            <li><a href={site.networkUrl} target="_blank" rel="noopener noreferrer">NETWORK Coin</a></li>
          </ul>
          {site.contactEmail ? (
            <p className="footer__contact">
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </p>
          ) : null}
          <p className="footer__disclaimer">{site.disclaimer}</p>
          <p className="footer__copy">&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
