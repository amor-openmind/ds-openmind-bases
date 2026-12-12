/* @jsx React.createElement */

const Ticker = ({t}) => (
  <div className="ticker" aria-hidden="true">
    <div className="ticker__track">
      {Array.from({length: 3}).map((_, rep) => (
        <React.Fragment key={rep}>
          {LANGS.map((l) => (
            <span key={l.code + rep} className="ticker__item">
              <span>{l.code}</span>
              <span className="native" lang={l.code}>{l.native}</span>
              <span className="ticker__dot" aria-hidden="true"></span>
            </span>
          ))}
        </React.Fragment>
      ))}
    </div>
  </div>
);

const SiteFooter = ({t, lang, showTicker}) => (
  <React.Fragment>
    {showTicker && <Ticker t={t}/>}
    <footer className="site-footer">
      <div className="page">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a className="site-header__brand" href="#top" aria-label="fishja" style={{marginInlineEnd: 0}}>
              <Logomark size={22}/>
              <span className="site-header__wordmark" style={{fontSize: 18}}>fishja</span>
            </a>
            <p className="site-footer__tagline">{t.footerTagline}</p>
            <span className="site-footer__made">
              <IPin style={{width: 12, height: 12}}/>
              <span>{t.footerMade}</span>
            </span>
          </div>

          <div>
            <h3>{t.footerProd}</h3>
            <ul>
              {t.prodLinks.map(([label, href]) => (
                <li key={label}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3>{t.footerLangs}</h3>
            <ul className="site-footer__lang-list">
              {LANGS.map(l => (
                <li key={l.code}>
                  <span className="code">{l.code}</span>
                  <a className="native" lang={l.code} href="#">{l.native}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>{t.footerAbout}</h3>
            <ul>
              {t.aboutLinks.map(([label, href]) => (
                <li key={label}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="left">
            <span>©</span>
            <span className="mono" style={{fontSize: 12, letterSpacing: "0.04em"}}>{t.rights.split(" · ")[0]}</span>
            <span>·</span>
            <span>{t.copyFrom}</span>
            <a className="external" href="https://solutions.codes" target="_blank" rel="noreferrer">
              <strong style={{color: "var(--fg)"}}>{t.publisher}</strong>
              <IExternal/>
            </a>
          </div>
          <div className="right">
            {t.aboutLinks.slice(0, 3).map(([label, href]) => (
              <a key={label} href={href}>{label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  </React.Fragment>
);

Object.assign(window, { SiteFooter });
