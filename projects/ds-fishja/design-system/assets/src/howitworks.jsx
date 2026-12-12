/* @jsx React.createElement */

const HowItWorks = ({t, lang}) => {
  return (
    <section className="how" id="how">
      <div className="page">
        <div className="how__header">
          <div>
            <div className="proof__eyebrow" style={{marginBlockEnd: 16}}>{t.howEyebrow}</div>
            <h2>{t.howTitle}</h2>
          </div>
          <p className="how__lede">{t.howLede}</p>
        </div>

        <div className="timeline" role="list">
          {t.steps.map((s, i) => (
            <div
              key={s.n}
              className={`step${i === 0 ? " step--highlight" : ""}`}
              role="listitem"
            >
              <div className="step__num mono" aria-hidden="true">
                {fmtNum(s.n, lang)}
              </div>
              <div className="step__body">
                <h3 className="step__title">{s.title}</h3>
                <p className="step__copy">{s.copy}</p>
                <div className="step__action">
                  <a href="#">
                    <span>{s.action}</span>
                    <IArrowRight className={lang === "fa" || lang === "ar" ? "rtl-flip" : ""} style={(lang === "fa" || lang === "ar") ? {transform: "scaleX(-1)"} : null}/>
                  </a>
                  <span className="mono" style={{fontSize: 11, color: "var(--fg-3)", letterSpacing: "0.04em", textTransform: "uppercase", marginInlineStart: 8}}>{s.meta}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { HowItWorks });
