/* @jsx React.createElement */

const Proof = ({t, lang}) => {
  const lede = {
    de: ["Deutsch", "English", "فارسی", "العربية", "Русский"],
    en: ["Deutsch", "English", "فارسی", "العربية", "Русский"],
    fa: ["آلمانی", "انگلیسی", "فارسی", "عربی", "روسی"],
  };
  const langs = lede[lang] || lede.en;
  return (
    <section className="proof">
      <div className="page">
        <div className="proof__header">
          <span className="proof__eyebrow">{t.proofEyebrow}</span>
          <span className="proof__caption">{t.proofCaption}</span>
        </div>

        <div className="proof__grid">
          <div className="proof__cell">
            <div className="proof__num mono">{fmtNum(t.stat1Num, lang)}</div>
            <div className="proof__label">{t.stat1Label}</div>
            <p className="proof__desc">{t.stat1Desc}</p>
            <span className="proof__tag">{t.stat1Tag}</span>
          </div>

          <div className="proof__cell">
            <div className="proof__num mono">{fmtNum(t.stat2Num, lang)}</div>
            <div className="proof__label">{t.stat2Label}</div>
            <p className="proof__desc">{t.stat2Desc}</p>
            <div className="proof__langs">
              {langs.map((L, i) => {
                const code = ["de","en","fa","ar","ru"][i];
                const isScript = code === "fa" || code === "ar";
                return (
                  <span key={i} className={`proof__lang${isScript ? " proof__lang--script" : ""}`} lang={code}>{L}</span>
                );
              })}
            </div>
          </div>

          <div className="proof__cell">
            <div className="proof__num mono">
              {fmtNum(t.stat3Num, lang)}
              <span className="unit"> {t.stat3Unit}</span>
            </div>
            <div className="proof__label">{t.stat3Label}</div>
            <p className="proof__desc">{t.stat3Desc}</p>
            <div className="proof__clock"><ClockMark/></div>
            <span className="proof__tag">{t.stat3Tag}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { Proof });
