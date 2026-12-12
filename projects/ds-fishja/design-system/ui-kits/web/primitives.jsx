/* @jsx React.createElement */
// Primitive building blocks for the fishja UI kit

const Button = ({variant = 'secondary', size = 'md', children, ...rest}) => {
  const cls = `btn btn--${variant}${size !== 'md' ? ' btn--' + size : ''}`;
  return <button className={cls} {...rest}>{children}</button>;
};

const Field = ({label, hint, error, id, type = 'text', ...rest}) => (
  <div className="field">
    <label className="field__label" htmlFor={id}>{label}</label>
    <input
      id={id}
      type={type}
      className="input"
      aria-invalid={!!error}
      aria-describedby={hint || error ? id + '-hint' : undefined}
      {...rest}
    />
    {error ? <div className="field__error" id={id + '-hint'}>{error}</div>
     : hint ? <div className="field__hint"  id={id + '-hint'}>{hint}</div> : null}
  </div>
);

const Badge = ({variant, solid, children}) => {
  const cls = ['badge'];
  if (variant) cls.push('badge--' + variant);
  if (solid) cls.push('badge--solid');
  return <span className={cls.join(' ')}>{children}</span>;
};

const Alert = ({variant = 'info', title, children}) => (
  <div className={`alert alert--${variant}`} role="status">
    <div>
      {title && <div style={{fontWeight: 500, marginBottom: 2}}>{title}</div>}
      <div style={{color: 'var(--fg-2)', fontSize: 14, lineHeight: 1.5}}>{children}</div>
    </div>
  </div>
);

const ProgressBar = ({value, max = 100, label}) => (
  <div>
    {label && <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6}}>
      <div style={{fontSize: 14, fontWeight: 500}}>{label}</div>
      <div className="mono-num" style={{fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg-2)'}}>{value} / {max}</div>
    </div>}
    <div style={{blockSize: 4, background: 'var(--divider)', borderRadius: 999, overflow: 'hidden'}}>
      <div style={{blockSize: '100%', inlineSize: `${(value / max) * 100}%`, background: 'var(--teal-highlight)', transition: 'inline-size 200ms var(--ease)'}} />
    </div>
  </div>
);

const Eyebrow = ({children, style}) => (
  <div className="eyebrow" style={{fontSize: 12, fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--fg-2)', ...style}}>{children}</div>
);

const ParaCite = ({children}) => (
  <span className="para-cite" style={{fontFamily: 'var(--font-mono)', fontSize: '0.9375em'}}>{children}</span>
);

Object.assign(window, {Button, Field, Badge, Alert, ProgressBar, Eyebrow, ParaCite});
