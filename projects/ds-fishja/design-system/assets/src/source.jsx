/* @jsx React.createElement */

const SourceSection = ({t, lang}) => (
  <section className="source" id="source">
    <div className="page">
      <div className="source__grid">
        <div className="source__crest">
          <SourceCrest/>
          <div className="source__crest-label">{t.sourceCrestLabel}</div>
        </div>
        <div>
          <div className="source__eyebrow">{t.sourceEyebrow}</div>
          <h2>{t.sourceTitle}</h2>
          <p className="source__body">{t.sourceBody1}</p>
          <p className="source__body">{t.sourceBody2}</p>

          <div className="source__meta">
            {Object.entries(t.meta).map(([k, [key, val]]) => (
              <div key={k} className="source__meta-row">
                <span className="source__meta-key">{key}</span>
                <span className="source__meta-val mono">{val}</span>
              </div>
            ))}
          </div>

          <div className="source__links">
            {t.sourceLinks.map(([label, url], i) => (
              <a key={i} href={"https://" + url} className="external" target="_blank" rel="noreferrer">
                <span>{label}</span>
                <IExternal/>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

Object.assign(window, { SourceSection });
