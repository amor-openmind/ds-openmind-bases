/* @jsx React.createElement */

const Hero = ({t, lang, illustration}) => {
  const langInfo = LANGS.find(l => l.code === lang) || LANGS[0];
  return (
    <section className="hero" id="top">
      <div className="page">
        <div className="hero__grid">
          <div>
            <div className="hero__eyebrow">
              <span className="dot" aria-hidden="true"></span>
              <span>{t.eyebrow}</span>
            </div>
            <h1>
              {t.h1l1}<br/>
              {t.h1l2}<br/>
              {t.h1l3}
            </h1>
            <p className="hero__lede">{t.lede}</p>

            <div className="hero__cta">
              <a className="btn btn--primary btn--lg" href="#practice">
                <IPlay/>
                <span>{t.ctaPrimary}</span>
              </a>
              <a className="btn btn--ghost btn--lg" href="#how">
                <IChevronDown/>
                <span>{t.ctaSecondary}</span>
              </a>
            </div>

            <div className="hero__meta">
              <span className="hero__meta-item">
                <IShield/>
                <span>{t.metaBased}</span>
              </span>
              <span className="dot-sep" aria-hidden="true">·</span>
              <span className="hero__meta-item">
                <IClock/>
                <span>{t.metaTime}</span>
              </span>
              <span className="dot-sep" aria-hidden="true">·</span>
              <span className="hero__meta-item">
                <ICheck/>
                <span>{t.metaFree}</span>
              </span>
            </div>
          </div>

          <div className="hero__art" aria-hidden="true">
            {illustration === "bavaria-lake" && <HeroBavariaLake/>}
            {illustration === "bavaria-lake" && (
              <span className="hero__art-label" style={langInfo.dir === "rtl" ? {insetInlineStart: 0} : null}>{t.heroArtLabel}</span>
            )}
          </div>
        </div>
        <hr className="hero__rule" />
      </div>
    </section>
  );
};

Object.assign(window, { Hero });
