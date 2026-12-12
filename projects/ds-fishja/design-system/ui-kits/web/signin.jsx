/* @jsx React.createElement */
// Sign-in — magic link (no passwords; editorial exam-prep vibe)

const SignIn = ({onSignIn}) => {
  const [email, setEmail] = React.useState('');
  const [sent, setSent] = React.useState(false);
  return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', minBlockSize: 'calc(100vh - 72px)', paddingInline: 32, paddingBlock: 48}}>
      <div style={{inlineSize: '100%', maxInlineSize: 420}}>
        <div className="eyebrow" style={{fontSize: 12, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fg-2)', marginBlockEnd: 14}}>Anmelden</div>
        <h1 style={{fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.12, margin: 0, marginBlockEnd: 10}}>
          Willkommen zurück.
        </h1>
        <p style={{color: 'var(--fg-2)', fontSize: 15, lineHeight: 1.6, marginBlockEnd: 32}}>
          Geben Sie Ihre E-Mail-Adresse ein. Wir senden Ihnen einen Link zum Anmelden.
        </p>

        {sent ? (
          <Alert variant="success" title="Link gesendet">
            Prüfen Sie Ihr Postfach für {email}. Der Link läuft in 15&nbsp;Minuten ab.
          </Alert>
        ) : (
          <form onSubmit={e => {e.preventDefault(); if(email) setSent(true);}} style={{display: 'flex', flexDirection: 'column', gap: 20}}>
            <Field
              id="email"
              label="E-Mail-Adresse"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="anna@example.de"
              hint="Wir speichern keine Passwörter. Jede Anmeldung nutzt einen neuen Link."
              autoComplete="email"
            />
            <Button type="submit" variant="primary" size="lg">Anmeldelink senden</Button>
          </form>
        )}

        <hr className="divider" style={{marginBlock: 32, border: 0, borderBlockStart: '1px solid var(--divider)'}} />
        <div style={{fontSize: 14, color: 'var(--fg-2)'}}>
          Noch kein Konto? <a href="#" style={{color: 'var(--accent)'}}>Kostenlos registrieren</a>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, {SignIn});
