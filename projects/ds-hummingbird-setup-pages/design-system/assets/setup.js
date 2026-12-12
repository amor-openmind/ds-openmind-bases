/* Hummingbird Setup — page logic.
   Reads the local setup API (same origin), renders the seven stages, the
   interview, the install scope and the release security status, and never
   shows a result the server state does not report.
   Shows built-in preview sample data, without any request, when no setup
   key is in the address (the design preview). Scenes (?scene=) and language
   (?lang=) are read from the address only; see index.states.md. */
(function () {
  'use strict';

  var QS = new URLSearchParams(location.search);
  var KEY = QS.get('k');
  var POLL_MS = 2000;
  var DEBOUNCE_MS = 400;

  var LANG = QS.get('lang') === 'de' ? 'de' : 'en';
  // The first twelve are the scenes whose controls the layout measure tries; display-only scenes follow.
  var SCENES = ['full', 'solo-select', 'solo-deps', 'solo-installing', 'solo-refused', 'solo-unsigned', 'security-refused', 'not-evaluated', 'legacy-components', 'services-pending', 'admin-open', 'request-refused',
    'program-lost', 'solo-installed', 'security-on', 'security-off', 'connecting', 'request-unknown', 'no-key', 'program-down', 'not-reported', 'legacy-no-package-name',
    'stage-refused', 'step-unknown', 'gates-unreported', 'interview-submitting', 'submit-unconfigured', 'interview-refused', 'host-checking', 'admin-wait', 'legacy-filter-empty', 'copy-blocked',
    'live-expired', 'live-hardware-changed', 'live-activation-error', 'admin-credentials'];
  // Earlier single-card scene names open the combined scene that now shows their state.
  var SCENE_ALIASES = {
    'activation-permanent': 'security-on', 'tenant-filled': 'security-on', 'offline-folder-valid': 'security-on',
    'activation-temporary': 'security-off', 'tenant-empty': 'security-off', 'deployment-modes': 'security-off',
    'activation-expired': 'live-expired', 'tenant-saved': 'live-expired', 'offline-folder-missing': 'live-expired',
    'activation-hardware-mismatch': 'live-hardware-changed', 'activation-error': 'live-activation-error'
  };
  var SCENE_ASKED = SCENE_ALIASES[QS.get('scene')] || QS.get('scene');
  var SCENE = SCENES.indexOf(SCENE_ASKED) >= 0 ? SCENE_ASKED : 'full';

  var app = {
    mode: 'loading',      // loading | live | preview | fatal
    state: null,
    lastJson: '',
    selected: null,       // stage index chosen by the user
    banner: null,         // {tone, title, code, text}
    lost: false,          // live server stopped answering
    inflight: 0,
    readbackText: '',
    activationSecret: '',
    activationError: null,
    adminPassShown: false,
    dirty: {},            // "moduleId|field" -> local value not yet acknowledged
    timers: {},
    choice: null,         // install scope chosen on this page ('full' or a module id)
    acceptUnsigned: null, // module id the operator confirmed for unsigned build output (solo-unsigned), else null
    soloSeq: 0,           // number of the latest solo plan/clear request; an older answer is ignored
    soloOpen: 0,          // solo plan/clear requests sent and not yet answered
    optInResent: false,   // the plan with the opt-in was sent again once for the current opt-in
    copy: 'idle',         // idle | copied | blocked
    lc: {                 // Legacy Coredaemon selection (local view state)
      sel: null,
      open: false, filter: '', group: 'all',
      timer: null, inflight: 0, resetScroll: false
    }
  };

  /* ---------------- strings (EN / DE, same keys) ---------------- */
  var STR = {
    en: {
      docTitle: 'Hummingbird Setup', skip: 'Skip to setup step', poweredBy: 'powered by OPEN MIND',
      sampleTitle: 'Preview sample data.', sampleText: 'No setup program answered, so this page shows built-in example data. Nothing you do here is sent anywhere.',
      footNote: 'This page never installs on its own. Install stays disabled until every gate passes.',
      install: 'Install', installing: 'Installing…', installed: 'Installed', stagesNav: 'Setup stages',
      connLoading: 'Connecting…', connLive: 'Connected to setup program', connPreview: 'Preview', connFatal: 'Not connected', connLost: 'Setup program not answering',
      whyNone: 'Install disabled: the setup program has not reported which stages passed.', whyConn: 'Install disabled: not connected to the setup program.',
      whyConnecting: 'Install disabled: waiting for the setup program to answer.', whyLost: 'Install disabled: the setup program is not answering.',
      whyGate: 'Install disabled: {stage} did not pass. {fix}', whyWait: 'Install disabled: {stage} has no result yet. This page updates when setup reports it.',
      whyNotRun: 'Install disabled: {stage} has not been checked yet. Setup checks it when the setup program runs the plan.',
      whyPending: 'Install disabled until setup finishes: {pct} of the setup steps are done.', goTo: 'Go to {name}',
      fix_prerequisites: 'Make this host meet what the failed check names, then run setup again in the setup program.',
      fix_docker: 'Install or start a Docker version this release supports, then run setup again in the setup program.',
      fix_singleton: 'Another owner manages these services on this host. Stop or remove that owner, then run setup again in the setup program.',
      fix_release: 'Put the release that matches its published evidence in the release folder, then run setup again in the setup program.',
      fix_generic: 'Open the stage to see the refusing step, fix it on this host, then run setup again in the setup program.',
      planIdle: 'Not started', connAria: 'Connecting to the setup program',
      loadH: 'Connecting to the setup program', loadText: 'The setup stages appear here when the setup program answers.',
      pendingAria: 'Setup steps done', pendingLine: 'Starting the services. This page updates on its own.',
      whyKey: 'Install disabled: this setup link is missing its key.',
      kind_service: 'Service', kind_web: 'Web', kind_native: 'Native', kind_runtime: 'Runtime', kind_java: 'Java', kind_python: 'Python',
      lcPkgNone: 'Package name not reported yet', pathHintNative: 'Folder of the existing installation on this host.', pathHintDocker: 'No path needed in docker mode.',
      whyFull: 'All gates passed. Install sets up the full product.', whySolo: 'Installs {mods} only. {n} modules stay untouched.',
      whyRun: 'Installing {mod}: {pct} done.', whyDone: '{mod} is installed. Other modules were not touched.',
      whyDep: 'Install blocked: {mod} needs {dep}, which is not available.', whyBound: 'Install blocked: the release is not bound to this installation.',
      whyInstalled: 'Already installed. Open Admin Dashboard to manage this installation.',
      whyActivation: 'Install disabled: device activation is required before installing. Paste a device secret in Device activation and select Apply device secret, or select Get 30-day secret first.',
      whySoloRefused: 'Install blocked: {msg}',
      unsignedNeeds: 'Not signed by the publisher.',
      unsignedTag: 'Unsigned',
      unsignedLine: '{mod} {ver} is not signed by the publisher. Tick the box to allow installing this one unsigned release.',
      unsignedConfirm: 'Allow installing this unsigned release',
      unsignedConfirmedSummary: 'Installs unsigned {mod} {ver} only. {n} modules stay untouched.',
      unsignedWhyBlocked: 'Install disabled: {mod} {ver} is not signed by the publisher. Confirm in What to install to allow installing this one unsigned release.',
      whyConflict: 'Install blocked: {mod} conflicts with {conflict}.',
      conflictsNote: 'Conflicts with {list}.',
      stPassed: 'Passed', stRefused: 'Refused', stNotrun: 'Not run', stUnknown: 'Unknown', stSkipped: 'Skipped', stRunning: 'Running',
      lostTitle: 'The setup program is not running.', lostText: 'The last known state is shown. This page reconnects when it answers again.',
      keyMissing: 'This setup link is missing its key. Reopen it from the setup program.',
      previewOnly: 'Preview only. Changes are not sent anywhere.',
      noArrive: 'The request may not have arrived. Check the state before you try again.',
      code: 'Code:', dismiss: 'Dismiss', interviewSum: 'Interview', notEvaluated: 'Not evaluated',
      stageAria: 'Stage {n}, {name}, {state}', stageOf: 'Stage {n} of {total}: {name}',
      lead1: 'Setup checks this host, then starts services. First, tell it what is already installed here.',
      lead2: 'Facts about this host that setup needs before anything else runs.',
      lead3: 'Docker must be installed, running and qualified for this release.',
      lead4: 'Only one owner may manage these services. Setup stops if it finds another one. It never adopts, stops or removes a service it found.',
      lead5: 'The release you install must match its published evidence.',
      lead6: 'Services start only after every earlier gate passed.',
      lead7: 'When everything is ready, you finish setup in the Admin Dashboard.',
      leadAccess: 'Setup checks this host, starts the services and hands you over to the Admin Dashboard. It stops at the first gate that does not pass.',
      noStepsHere: 'No plan steps belong to this stage.', firstNotPassed: 'First step not passed', firstRefusing: 'First refusing step',
      emptyTitle: 'Not evaluated yet', emptyText: 'Setup has not checked this stage. Results show here once the plan runs.',
      kvPlan: 'Plan', kvOutcome: 'Outcome', kvCode: 'Code', kvError: 'Error', kvExecutor: 'Changes', executorOff: 'This plan only checks the host. To make changes, run setup in the setup program.',
      checks: 'Checks', passedOf: '{a} of {b} passed', observedH: 'Observed on this host', checkingHost: 'Checking this host…', hostChecksOf: 'Host checks: {a} of {b} done', nothingObserved: 'Nothing observed yet.', notObserved: 'Not observed', errorWord: 'Error',
      obs_os: 'Operating system', obs_architecture: 'Architecture', obs_freeSpace: 'Free space',
      adminOpenH: 'Open the Admin Dashboard setup page', adminOpenLead: 'Finish setup there. Sign in with the account the setup program gave you.', adminOpenBtn: 'Open setup page',
      adminWaitH: 'Setup address not available yet', adminWaitText: 'The address appears here when every earlier stage has passed.',
      ivH: 'Existing installation', ivSub: 'Skip if nothing is installed yet.', readbackLabel: 'Saved module readback',
      load: 'Load', refusedWord: 'Refused', modulesAria: 'Modules', confirm: 'I confirm these answers describe this host', noReadback: 'No readback loaded.',
      whyNoServer: 'No server is configured for answers, so submit is unavailable. Setup keeps your answers on this host only.', submitting: 'Submitting…',
      whyAnswer: 'Load a readback, answer every module and confirm to submit.', whyReady: 'Ready to submit.', whySubmitted: 'Answers submitted.', submit: 'Submit answers',
      submitStatus: 'Submit status', receipt: 'Receipt', product: 'Product', nativePath: 'Native path', modeFor: 'Mode for {name}', unknownKind: 'unknown kind',
      lcH: 'Legacy Coredaemon', lcSub: 'Choose the repositories setup installs from the legacy package.', lcNone: 'The setup program has not reported the legacy package yet.',
      lcSelected: '{a} / {b} selected', lcConfigure: 'Configure components', lcFilter: 'Filter repositories', lcFilterPh: 'Filter repositories…', lcGroupAria: 'Repository group',
      lcSelAll: 'Select all', lcDeselAll: 'Deselect all', lcSelAllAria: 'Select all shown repositories', lcDeselAllAria: 'Deselect all shown repositories',
      lcShowing: 'Showing {a} of {b}. Select all and Deselect all change only these.', lcReposAria: 'Repositories', lcEmpty: 'No repository matches this filter.', unknown: 'Unknown',
      g_all: 'All', g_base: 'CoreDaemon & Base', g_web: 'WEB Shell', g_sm: 'Java & Python Modules', g_xa: 'WebApp Apps', g_xp: 'WebApp Plugins',
      fatalKey1: 'This setup link is missing its key.', fatalKey2: 'Reopen it from the setup program.', fatalDown1: 'The setup program is not running.', fatalDown2: 'Start setup on this server again. It opens this page for you.',
      onPage: 'On this page:', onPageAria: 'On this page', toTop: 'Back to top',
      endH: 'Next stages', endLink: 'Next stages', endLead: 'Setup continues with these stages. Open one to see its checks.', lcDlgH: 'Legacy Coredaemon components', lcDone: 'Done', tagNotChosen: 'Not chosen',
      readbackHint: 'Paste the saved module readback from the existing installation.',
      scopeH: 'What to install', scopeSub: 'Install the full product, or one module with only what it needs.',
      scopeAria: 'What to install', scopeFull: 'Full product', scopeFullNeeds: 'Every module of this release.',
      needsRuntime: 'Needs only the Hummingbird runtime.', needsList: 'Needs {list}.', withEvery: 'Installed with every module.',
      missingNeeds: 'Not in this release package.',
      tagInstalls: 'Installs', tagDep: 'Needed', tagUntouched: 'Untouched', tagMissing: 'Missing', tagInstalled: 'Installed',
      scopeSumFull: 'Installs all {n} modules of this release.', scopeSumSolo: 'Installs {mods}. {n} modules stay untouched.',
      scopeNone: 'The setup program has not reported which modules it can install.',
      runAria: 'Installing {mod}', ph1: 'Checking dependencies', ph2: 'Unpacking {mod}', ph3: 'Starting {mod}', ph4: 'Done',
      soloDoneLine: '{mod} is installed. {n} modules were not touched.',
      missingLine: '{mod} cannot be installed: {dep} is missing. Put its package in the release folder.', recheck: 'Check again',
      secH: 'Release security', secOn: 'On', secOff: 'Off',
      secText: 'When release security is on, every release is signed for one installation. Setup checks this signature with the secret key of this setup project before it installs a release, and the services check it again before they start. A release that is copied to another place, or signed for another installation, does not install and does not start.',
      secOffText: 'Release security is off. Releases install and start without a signature check. Turn it on in the setup program to bind releases to this installation.',
      kvInstall: 'Installation number', kvHost: 'Host', kvBound: 'Releases bound', kvSig: 'Install signature', kvKey: 'Secret key',
      boundSince: 'Yes, since {date}', notBound: 'No', sinceDate: '14 Nov 2026',
      sigChecked: 'Checked for every release', sigNotChecked: 'Not checked', keyHeld: 'Held by this setup project', keyNone: 'Not created',
      copyInst: 'Copy installation number', secIdle: 'Send this installation number when you ask for a release.', secCopied: 'Installation number copied.',
      copyBlocked: 'Copying was blocked. Select the number and copy it by hand.',
      boundTitle: 'Release {release} was refused: it is not bound to this installation.',
      boundText: 'Its signature belongs to installation {other}. Ask your OPEN MIND contact for the release of installation {inst}, or download it again from the Admin Dashboard of this installation.',
      secNone: 'The setup program has not reported the release security state.',
      mod_runtime: 'Hummingbird runtime', mod_coredaemon: 'CoreDaemon v2', mod_users: 'User Management', mod_admin: 'Admin Dashboard', mod_sync: 'System Sync', mod_nexus: 'om-nexus', mod_bdc: 'BigDataConnector',
      and: 'and',
      stage_access: 'Access & context', stage_prerequisites: 'Prerequisites', stage_docker: 'Docker readiness', stage_singleton: 'Singleton ownership', stage_release: 'Release evidence', stage_services: 'Services', stage_admin: 'Admin setup',
      step_host: 'Host facts', step_docker: 'Docker qualification', step_singleton: 'Singleton ownership', step_release: 'Release evidence', step_start: 'Service start', step_health: 'Health gate', step_access: 'Access gate',
      statusReadback: 'Readback loaded: 3 modules. Answer each module, then confirm.', statusSubmitted: 'Answers submitted for 3 modules.',
      refusedChange: 'The setup program refused your change to {change} in {card}.',
      refusedChangeText: 'This page shows the state the program kept. Make the change again there, or ask the person who runs the setup program why it was refused.',
      refusedInline: 'Change to {change} was refused.',
      viewRefusal: 'View details',
      refusedAny: 'The setup program refused your last change.',
      chg_answer: '{field} of {module}', chg_mode: 'Mode', chg_readback: 'the saved module readback', chg_confirm: 'the confirmation', chg_submit: 'the submitted answers',
      chg_legacy: 'the repository selection', chg_scope: 'the install choice ({name})', chg_recheck: 'the dependency check', chg_install: 'Install',
      card_footer: 'the Install footer',
      whyUnsure: 'Install disabled: the last change may not have reached the setup program. Select Check again above.',
      code_setup_singleton_conflict: 'Another owner manages these services on this host.',
      code_answer_refused: 'The setup program did not accept this answer.',
      code_readback_refused: 'The readback format or content could not be verified.',
      ivRefused: 'The setup program could not use this readback. Paste the full readback from the existing installation, then select Load again.',
      ivEmptyTitle: 'No existing modules loaded',
      ivEmptyText: 'Module rows (Product, mode and Native path) and the confirmation box appear here once a valid readback is loaded.',
      notReportedTag: 'Not reported',
      scopePlaceholderRow: 'Awaiting release package report.',
      pendingPhase: '{step}: Running. {a} of {b} setup steps done.', submitAria: 'Sending answers',
      checkAria: 'Checking this host', recheckAria: 'Checking dependencies',
      obsv_linux: 'Linux', obsv_windows: 'Windows', obsv_macos: 'macOS', obsv_x64: 'x64', obsv_arm64: 'ARM64',
      // Admin credentials card
      credH: 'User Management & Admin Dashboard credentials',
      credOwner: 'Owned by User Management — the same administrator account signs in to Admin Dashboard.',
      credUmLabel: 'User Management',
      credUserLabel: 'Username',
      credPassLabel: 'Password',
      credSavedLabel: 'Saved locally',
      credCopy: 'Copy',
      credReveal: 'Reveal',
      credHide: 'Hide',
      credMask: '••••••••••••',
      // Device activation card
      actH: 'Device activation',
      actBadgePermanent: 'Permanent',
      actBadgeTemporary: 'Temporary (30 days)',
      actBadgeActive: 'Active',
      actBadgeExpired: 'Expired',
      actBadgeHwMismatch: 'Hardware changed',
      actBadgeMissing: 'Not activated',
      actStatusPermanent: 'Permanent activation active for this machine.',
      actStatusTemporary: '30-day temporary secret active. Update with a permanent secret in Admin Dashboard before expiry.',
      actStatusTemporaryDays: '30-day temporary secret active ({days} day(s) remaining). Update with a permanent secret in Admin Dashboard before expiry.',
      actStatusTemporaryDaysUntil: '30-day temporary secret active ({days} day(s) remaining, until {expires}). Update with a permanent secret in Admin Dashboard before expiry.',
      actStatusHwMismatch: 'Hardware change detected. Request a new 30-day temporary secret from Hummingbird Device Seal and paste it below.',
      actStatusExpired: 'Temporary secret expired. Services stay locked until a permanent activation secret is applied.',
      actStatusMissing: 'No active device secret yet. Open Hummingbird Device Seal with your hardware hash to generate a 30-day temporary secret.',
      actHashLabel: 'Hardware hash',
      actHashCalc: 'Calculating…',
      actSealLabel: 'Secret maker',
      actSealOpen: 'Open Hummingbird Device Seal',
      actSealUnconfigured: 'Hummingbird Device Seal address not reported yet.',
      actSecretLabel: 'Signed device secret (30-day temporary or permanent)',
      actSecretHint: 'Generate a device-signed secret via Hummingbird Device Seal and paste it here.',
      actSecretPh: 'HBS1…',
      actApply: 'Apply device secret',
      actGetTemp: 'Get 30-day secret',
      actErrRefused: 'The device secret was not accepted for this host. Check that it matches the hardware hash above, then select Apply device secret again.',
      actErrGeneric: 'Could not apply the device secret. Request a fresh secret from Hummingbird Device Seal and select Apply device secret again.',
      // First tenant & customer card
      ftH: 'First tenant & customer',
      ftBadgeConfigured: 'Saved',
      ftBadgePending: 'Not saved yet',
      ftHint: 'Creates the first tenant for Admin Dashboard and sends customer details with enabled modules to Hummingbird Device Seal.',
      ftNameLabel: 'Tenant name', ftNamePh: 'e.g. Plant North',
      ftSlugLabel: 'Tenant slug', ftSlugPh: 'auto-generated if empty',
      ftCompanyLabel: 'Company name', ftCompanyPh: 'Legal company name',
      ftEmailLabel: 'Contact email', ftEmailPh: 'ops@plant-north.invalid',
      ftCountryLabel: 'Country', ftCountryPh: 'DE',
      ftNotesLabel: 'Notes', ftNotesPh: 'Plant or site details',
      ftSave: 'Save first tenant',
      // Deployment mode & release source card
      depH: 'Deployment mode & release source',
      depBadgeOnline: 'Online DMZ SVN',
      depBadgeOffline: 'Offline folder',
      depDmzLabel: 'DMZ SVN server',
      depLegacyLabel: 'Legacy Coredaemon',
      depLegacyOnly: 'Native only (locked)',
      depModeLabel: 'Hummingbird suite installation mode (Admin Dashboard, User Management, BDC, CoreDaemon v2)',
      depModeDocker: 'Docker (recommended)',
      depModeNative: 'Native (Windows service / host)',
      depSourceLabel: 'Package source (online DMZ SVN or local offline folder)',
      depSourceOnline: 'Online DMZ SVN',
      depSourceOffline: 'Offline folder (no internet)',
      depOffFolderLabel: 'Offline packages directory',
      depOffFolderPh: 'e.g. C:\\OM\\OfflineReleases',
      depOffVerify: 'Verify offline folder',
      depOffValid: '{n} package file(s) found',
      depOffMissing: 'No valid release package found in this folder. Enter a folder containing full.zip, patch.zip, or release-manifest.json and select Verify offline folder.',
      depRunChecks: 'Run host checks'
    },
    de: {
      docTitle: 'Hummingbird Setup', skip: 'Zum Einrichtungsschritt springen', poweredBy: 'powered by OPEN MIND',
      sampleTitle: 'Vorschau mit Beispieldaten.', sampleText: 'Kein Setup-Programm hat geantwortet. Diese Seite zeigt daher eingebaute Beispieldaten. Nichts, was Sie hier tun, wird gesendet.',
      footNote: 'Diese Seite installiert nie von selbst. Installieren bleibt gesperrt, bis jede Prüfung bestanden ist.',
      install: 'Installieren', installing: 'Wird installiert…', installed: 'Installiert', stagesNav: 'Einrichtungsphasen',
      connLoading: 'Verbindung wird hergestellt…', connLive: 'Mit dem Setup-Programm verbunden', connPreview: 'Vorschau', connFatal: 'Nicht verbunden', connLost: 'Setup-Programm antwortet nicht',
      whyNone: 'Installieren gesperrt: Das Setup-Programm hat nicht gemeldet, welche Phasen bestanden sind.', whyConn: 'Installieren gesperrt: Nicht mit dem Setup-Programm verbunden.',
      whyConnecting: 'Installieren gesperrt: Es wird auf die Antwort des Setup-Programms gewartet.', whyLost: 'Installieren gesperrt: Das Setup-Programm antwortet nicht.',
      whyGate: 'Installieren gesperrt: {stage} ist nicht bestanden. {fix}', whyWait: 'Installieren gesperrt: Für {stage} liegt noch kein Ergebnis vor. Die Seite aktualisiert sich, sobald Setup es meldet.',
      whyNotRun: 'Installieren gesperrt: {stage} wurde noch nicht geprüft. Setup prüft es, wenn das Setup-Programm den Plan ausführt.',
      whyPending: 'Installieren gesperrt, bis Setup fertig ist: {pct} der Setup-Schritte sind erledigt.', goTo: 'Zu {name}',
      fix_prerequisites: 'Sorgen Sie dafür, dass dieser Host erfüllt, was die abgelehnte Prüfung nennt, und führen Sie Setup im Setup-Programm erneut aus.',
      fix_docker: 'Installieren oder starten Sie eine Docker-Version, die dieses Release unterstützt, und führen Sie Setup im Setup-Programm erneut aus.',
      fix_singleton: 'Ein anderer Eigentümer verwaltet diese Dienste auf diesem Host. Stoppen oder entfernen Sie diesen Eigentümer und führen Sie Setup im Setup-Programm erneut aus.',
      fix_release: 'Legen Sie das Release, das zu seinen veröffentlichten Nachweisen passt, in den Release-Ordner und führen Sie Setup im Setup-Programm erneut aus.',
      fix_generic: 'Öffnen Sie die Phase, um den abgelehnten Schritt zu sehen, beheben Sie ihn auf diesem Host und führen Sie Setup im Setup-Programm erneut aus.',
      planIdle: 'Nicht gestartet', connAria: 'Verbindung zum Setup-Programm wird hergestellt',
      loadH: 'Verbindung zum Setup-Programm wird hergestellt', loadText: 'Die Setup-Phasen erscheinen hier, sobald das Setup-Programm antwortet.',
      pendingAria: 'Erledigte Setup-Schritte', pendingLine: 'Die Dienste werden gestartet. Diese Seite aktualisiert sich selbst.',
      whyKey: 'Installieren gesperrt: Diesem Setup-Link fehlt sein Schlüssel.',
      kind_service: 'Dienst', kind_web: 'Web', kind_native: 'Nativ', kind_runtime: 'Laufzeit', kind_java: 'Java', kind_python: 'Python',
      lcPkgNone: 'Paketname noch nicht gemeldet', pathHintNative: 'Ordner der bestehenden Installation auf diesem Host.', pathHintDocker: 'Im Docker-Modus ist kein Pfad nötig.',
      whyFull: 'Alle Prüfungen bestanden. Installieren richtet das ganze Produkt ein.', whySolo: 'Installiert nur {mods}. {n} Module bleiben unverändert.',
      whyRun: '{mod} wird installiert: {pct} erledigt.', whyDone: '{mod} ist installiert. Andere Module wurden nicht verändert.',
      whyDep: 'Installieren gesperrt: {mod} benötigt {dep}, und {dep} ist nicht verfügbar.', whyBound: 'Installieren gesperrt: Das Release ist nicht an diese Installation gebunden.',
      whyInstalled: 'Bereits installiert. Öffnen Sie das Admin Dashboard, um diese Installation zu verwalten.',
      whyActivation: 'Installieren gesperrt: Vor der Installation ist eine Geräteaktivierung erforderlich. Fügen Sie unter Geräteaktivierung einen Geräteschlüssel ein und wählen Sie Geräteschlüssel anwenden, oder wählen Sie zuerst 30-Tage-Schlüssel anfordern.',
      whySoloRefused: 'Installieren gesperrt: {msg}',
      unsignedNeeds: 'Nicht vom Herausgeber signiert.',
      unsignedTag: 'Unsigniert',
      unsignedLine: '{mod} {ver} ist nicht vom Herausgeber signiert. Aktivieren Sie das Kontrollkästchen, um dieses eine unsignierte Release zu installieren.',
      unsignedConfirm: 'Installation dieses unsignierten Release zulassen',
      unsignedConfirmedSummary: 'Installiert nur das unsignierte {mod} {ver}. {n} Module bleiben unverändert.',
      unsignedWhyBlocked: 'Installieren gesperrt: {mod} {ver} ist nicht vom Herausgeber signiert. Bestätigen Sie unter Was installiert wird, um dieses eine unsignierte Release zuzulassen.',
      whyConflict: 'Installieren gesperrt: {mod} steht in Konflikt mit {conflict}.',
      conflictsNote: 'Konflikt mit {list}.',
      stPassed: 'Bestanden', stRefused: 'Abgelehnt', stNotrun: 'Nicht ausgeführt', stUnknown: 'Unbekannt', stSkipped: 'Übersprungen', stRunning: 'Läuft',
      lostTitle: 'Das Setup-Programm läuft nicht.', lostText: 'Der letzte bekannte Stand wird angezeigt. Die Seite verbindet sich neu, sobald es wieder antwortet.',
      keyMissing: 'Diesem Setup-Link fehlt sein Schlüssel. Öffnen Sie ihn erneut aus dem Setup-Programm.',
      previewOnly: 'Nur Vorschau. Änderungen werden nicht gesendet.',
      noArrive: 'Die Anfrage ist möglicherweise nicht angekommen. Prüfen Sie den Stand, bevor Sie es erneut versuchen.',
      code: 'Code:', dismiss: 'Schließen', interviewSum: 'Befragung', notEvaluated: 'Nicht ausgewertet',
      stageAria: 'Phase {n}, {name}, {state}', stageOf: 'Phase {n} von {total}: {name}',
      lead1: 'Setup prüft diesen Host und startet dann die Dienste. Geben Sie zuerst an, was hier schon installiert ist.',
      lead2: 'Fakten über diesen Host, die Setup braucht, bevor etwas anderes läuft.',
      lead3: 'Docker muss installiert sein, laufen und für dieses Release qualifiziert sein.',
      lead4: 'Nur ein Eigentümer darf diese Dienste verwalten. Setup hält an, wenn es einen anderen findet. Es übernimmt, stoppt oder entfernt nie einen gefundenen Dienst.',
      lead5: 'Das Release, das Sie installieren, muss zu seinen veröffentlichten Nachweisen passen.',
      lead6: 'Dienste starten erst, wenn jede frühere Prüfung bestanden ist.',
      lead7: 'Wenn alles bereit ist, schließen Sie die Einrichtung im Admin Dashboard ab.',
      leadAccess: 'Setup prüft diesen Host, startet die Dienste und übergibt Sie an das Admin Dashboard. Es hält bei der ersten Prüfung an, die nicht bestanden ist.',
      noStepsHere: 'Zu dieser Phase gehören keine Planschritte.', firstNotPassed: 'Erster nicht bestandener Schritt', firstRefusing: 'Erster abgelehnter Schritt',
      emptyTitle: 'Noch nicht ausgewertet', emptyText: 'Setup hat diese Phase noch nicht geprüft. Ergebnisse erscheinen hier, sobald der Plan läuft.',
      kvPlan: 'Plan', kvOutcome: 'Ergebnis', kvCode: 'Code', kvError: 'Fehler', kvExecutor: 'Änderungen', executorOff: 'Dieser Plan prüft den Host nur. Für Änderungen führen Sie Setup im Setup-Programm aus.',
      checks: 'Prüfungen', passedOf: '{a} von {b} bestanden', observedH: 'Auf diesem Host beobachtet', checkingHost: 'Dieser Host wird geprüft…', hostChecksOf: 'Host-Prüfungen: {a} von {b} erledigt', nothingObserved: 'Noch nichts beobachtet.', notObserved: 'Nicht beobachtet', errorWord: 'Fehler',
      obs_os: 'Betriebssystem', obs_architecture: 'Architektur', obs_freeSpace: 'Freier Speicher',
      adminOpenH: 'Einrichtungsseite des Admin Dashboard öffnen', adminOpenLead: 'Schließen Sie die Einrichtung dort ab. Melden Sie sich mit dem Konto an, das Ihnen das Setup-Programm gegeben hat.', adminOpenBtn: 'Einrichtungsseite öffnen',
      adminWaitH: 'Einrichtungsadresse noch nicht verfügbar', adminWaitText: 'Die Adresse erscheint hier, wenn jede frühere Phase bestanden ist.',
      ivH: 'Bestehende Installation', ivSub: 'Überspringen Sie dies, wenn noch nichts installiert ist.', readbackLabel: 'Gespeicherte Modul-Rückmeldung',
      load: 'Laden', refusedWord: 'Abgelehnt', modulesAria: 'Module', confirm: 'Ich bestätige, dass diese Antworten diesen Host beschreiben', noReadback: 'Keine Rückmeldung geladen.',
      whyNoServer: 'Für Antworten ist kein Server eingerichtet, daher ist Senden nicht verfügbar. Setup behält Ihre Antworten nur auf diesem Host.', submitting: 'Wird gesendet…',
      whyAnswer: 'Laden Sie eine Rückmeldung, beantworten Sie jedes Modul und bestätigen Sie, um zu senden.', whyReady: 'Bereit zum Senden.', whySubmitted: 'Antworten gesendet.', submit: 'Antworten senden',
      submitStatus: 'Sendestatus', receipt: 'Beleg', product: 'Produkt', nativePath: 'Nativer Pfad', modeFor: 'Modus für {name}', unknownKind: 'unbekannte Art',
      lcH: 'Legacy Coredaemon', lcSub: 'Wählen Sie die Repositorys, die Setup aus dem Legacy-Paket installiert.', lcNone: 'Das Setup-Programm hat das Legacy-Paket noch nicht gemeldet.',
      lcSelected: '{a} / {b} ausgewählt', lcConfigure: 'Komponenten konfigurieren', lcFilter: 'Repositorys filtern', lcFilterPh: 'Repositorys filtern…', lcGroupAria: 'Repository-Gruppe',
      lcSelAll: 'Alle auswählen', lcDeselAll: 'Alle abwählen', lcSelAllAria: 'Alle angezeigten Repositorys auswählen', lcDeselAllAria: 'Alle angezeigten Repositorys abwählen',
      lcShowing: '{a} von {b} angezeigt. Alle auswählen und Alle abwählen ändern nur diese.', lcReposAria: 'Repositorys', lcEmpty: 'Kein Repository passt zu diesem Filter.', unknown: 'Unbekannt',
      g_all: 'Alle', g_base: 'CoreDaemon & Basis', g_web: 'WEB-Shell', g_sm: 'Java- & Python-Module', g_xa: 'WebApp-Apps', g_xp: 'WebApp-Plugins',
      fatalKey1: 'Diesem Setup-Link fehlt sein Schlüssel.', fatalKey2: 'Öffnen Sie ihn erneut aus dem Setup-Programm.', fatalDown1: 'Das Setup-Programm läuft nicht.', fatalDown2: 'Starten Sie Setup auf diesem Server erneut. Es öffnet diese Seite für Sie.',
      onPage: 'Auf dieser Seite:', onPageAria: 'Auf dieser Seite', toTop: 'Zurück nach oben',
      endH: 'Nächste Phasen', endLink: 'Nächste Phasen', endLead: 'Setup geht mit diesen Phasen weiter. Öffnen Sie eine, um ihre Prüfungen zu sehen.', lcDlgH: 'Komponenten von Legacy Coredaemon', lcDone: 'Fertig', tagNotChosen: 'Nicht gewählt',
      readbackHint: 'Fügen Sie die gespeicherte Modul-Rückmeldung der bestehenden Installation ein.',
      scopeH: 'Was installiert wird', scopeSub: 'Installieren Sie das ganze Produkt oder ein Modul mit nur dem, was es braucht.',
      scopeAria: 'Was installiert wird', scopeFull: 'Ganzes Produkt', scopeFullNeeds: 'Jedes Modul dieses Release.',
      needsRuntime: 'Braucht nur die Hummingbird-Laufzeit.', needsList: 'Braucht {list}.', withEvery: 'Wird mit jedem Modul installiert.',
      missingNeeds: 'Nicht in diesem Release-Paket.',
      tagInstalls: 'Wird installiert', tagDep: 'Benötigt', tagUntouched: 'Unverändert', tagMissing: 'Fehlt', tagInstalled: 'Installiert',
      scopeSumFull: 'Installiert alle {n} Module dieses Release.', scopeSumSolo: 'Installiert {mods}. {n} Module bleiben unverändert.',
      scopeNone: 'Das Setup-Programm hat nicht gemeldet, welche Module es installieren kann.',
      runAria: '{mod} wird installiert', ph1: 'Abhängigkeiten werden geprüft', ph2: '{mod} wird entpackt', ph3: '{mod} wird gestartet', ph4: 'Fertig',
      soloDoneLine: '{mod} ist installiert. {n} Module wurden nicht verändert.',
      missingLine: '{mod} kann nicht installiert werden: {dep} fehlt. Legen Sie sein Paket in den Release-Ordner.', recheck: 'Erneut prüfen',
      secH: 'Release-Sicherheit', secOn: 'Ein', secOff: 'Aus',
      secText: 'Wenn die Release-Sicherheit eingeschaltet ist, wird jedes Release für genau eine Installation signiert. Setup prüft diese Signatur mit dem geheimen Schlüssel dieses Setup-Projekts, bevor es ein Release installiert, und die Dienste prüfen sie erneut, bevor sie starten. Ein Release, das an einen anderen Ort kopiert oder für eine andere Installation signiert wurde, wird nicht installiert und startet nicht.',
      secOffText: 'Die Release-Sicherheit ist ausgeschaltet. Releases werden ohne Signaturprüfung installiert und gestartet. Schalten Sie sie im Setup-Programm ein, um Releases an diese Installation zu binden.',
      kvInstall: 'Installationsnummer', kvHost: 'Host', kvBound: 'Releases gebunden', kvSig: 'Installationssignatur', kvKey: 'Geheimer Schlüssel',
      boundSince: 'Ja, seit {date}', notBound: 'Nein', sinceDate: '14. Nov. 2026',
      sigChecked: 'Bei jedem Release geprüft', sigNotChecked: 'Nicht geprüft', keyHeld: 'Liegt bei diesem Setup-Projekt', keyNone: 'Nicht erstellt',
      copyInst: 'Installationsnummer kopieren', secIdle: 'Senden Sie diese Installationsnummer mit, wenn Sie ein Release anfordern.', secCopied: 'Installationsnummer kopiert.',
      copyBlocked: 'Kopieren wurde blockiert. Markieren Sie die Nummer und kopieren Sie sie von Hand.',
      boundTitle: 'Release {release} wurde abgelehnt: Es ist nicht an diese Installation gebunden.',
      boundText: 'Seine Signatur gehört zur Installation {other}. Fordern Sie das Release für die Installation {inst} bei Ihrem OPEN MIND Ansprechpartner an, oder laden Sie es im Admin Dashboard dieser Installation erneut herunter.',
      secNone: 'Das Setup-Programm hat den Stand der Release-Sicherheit nicht gemeldet.',
      mod_runtime: 'Hummingbird-Laufzeit', mod_coredaemon: 'CoreDaemon v2', mod_users: 'User Management', mod_admin: 'Admin Dashboard', mod_sync: 'System Sync', mod_nexus: 'om-nexus', mod_bdc: 'BigDataConnector',
      and: 'und',
      stage_access: 'Zugang & Kontext', stage_prerequisites: 'Voraussetzungen', stage_docker: 'Docker-Bereitschaft', stage_singleton: 'Singleton-Eigentümerschaft', stage_release: 'Release-Nachweise', stage_services: 'Dienste', stage_admin: 'Admin-Einrichtung',
      step_host: 'Host-Fakten', step_docker: 'Docker-Qualifizierung', step_singleton: 'Singleton-Eigentümerschaft', step_release: 'Release-Nachweise', step_start: 'Dienststart', step_health: 'Gesundheitsprüfung', step_access: 'Zugangsprüfung',
      statusReadback: 'Rückmeldung geladen: 3 Module. Beantworten Sie jedes Modul und bestätigen Sie dann.', statusSubmitted: 'Antworten für 3 Module gesendet.',
      refusedChange: 'Das Setup-Programm hat Ihre Änderung an {change} in {card} abgelehnt.',
      refusedChangeText: 'Die Seite zeigt den Stand, den das Programm behalten hat. Nehmen Sie die Änderung dort erneut vor, oder fragen Sie die Person, die das Setup-Programm bedient, nach dem Grund.',
      refusedInline: 'Änderung an {change} wurde abgelehnt.',
      viewRefusal: 'Details ansehen',
      refusedAny: 'Das Setup-Programm hat Ihre letzte Änderung abgelehnt.',
      chg_answer: '{field} von {module}', chg_mode: 'Modus', chg_readback: 'der gespeicherten Modul-Rückmeldung', chg_confirm: 'der Bestätigung', chg_submit: 'den gesendeten Antworten',
      chg_legacy: 'der Repository-Auswahl', chg_scope: 'der Installationswahl ({name})', chg_recheck: 'der Abhängigkeitsprüfung', chg_install: 'Installieren',
      card_footer: 'der Installationsleiste',
      whyUnsure: 'Installieren gesperrt: Die letzte Änderung hat das Setup-Programm möglicherweise nicht erreicht. Wählen Sie oben Erneut prüfen.',
      code_setup_singleton_conflict: 'Ein anderer Eigentümer verwaltet diese Dienste auf diesem Host.',
      code_answer_refused: 'Das Setup-Programm hat diese Antwort nicht akzeptiert.',
      code_readback_refused: 'Format oder Inhalt der Rückmeldung konnten nicht geprüft werden.',
      ivRefused: 'Das Setup-Programm konnte diese Rückmeldung nicht verwenden. Fügen Sie die vollständige Rückmeldung der bestehenden Installation ein und wählen Sie erneut Laden.',
      ivEmptyTitle: 'Keine bestehenden Module geladen',
      ivEmptyText: 'Die Modulzeilen (Produkt, Modus und Nativer Pfad) sowie die Bestätigung erscheinen hier, sobald eine gültige Rückmeldung geladen ist.',
      notReportedTag: 'Nicht gemeldet',
      scopePlaceholderRow: 'Wartet auf Release-Paketbericht.',
      pendingPhase: '{step}: Läuft. {a} von {b} Setup-Schritten erledigt.', submitAria: 'Antworten werden gesendet',
      checkAria: 'Dieser Host wird geprüft', recheckAria: 'Abhängigkeiten werden geprüft',
      obsv_linux: 'Linux', obsv_windows: 'Windows', obsv_macos: 'macOS', obsv_x64: 'x64', obsv_arm64: 'ARM64',
      // Admin credentials card
      credH: 'Zugangsdaten für User Management & Admin Dashboard',
      credOwner: 'Verwaltet von User Management — dasselbe Administratorkonto meldet sich im Admin Dashboard an.',
      credUmLabel: 'User Management',
      credUserLabel: 'Benutzername',
      credPassLabel: 'Passwort',
      credSavedLabel: 'Lokal gespeichert',
      credCopy: 'Kopieren',
      credReveal: 'Anzeigen',
      credHide: 'Verbergen',
      credMask: '••••••••••••',
      // Device activation card
      actH: 'Geräteaktivierung',
      actBadgePermanent: 'Dauerhaft',
      actBadgeTemporary: 'Temporär (30 Tage)',
      actBadgeActive: 'Aktiv',
      actBadgeExpired: 'Abgelaufen',
      actBadgeHwMismatch: 'Hardware geändert',
      actBadgeMissing: 'Nicht aktiviert',
      actStatusPermanent: 'Dauerhafte Aktivierung für diesen Rechner ist aktiv.',
      actStatusTemporary: '30-Tage-Übergangsschlüssel ist aktiv. Hinterlegen Sie vor Ablauf einen dauerhaften Schlüssel im Admin Dashboard.',
      actStatusTemporaryDays: '30-Tage-Übergangsschlüssel ist aktiv ({days} Tag(e) verbleibend). Hinterlegen Sie vor Ablauf einen dauerhaften Schlüssel im Admin Dashboard.',
      actStatusTemporaryDaysUntil: '30-Tage-Übergangsschlüssel ist aktiv ({days} Tag(e) verbleibend, bis {expires}). Hinterlegen Sie vor Ablauf einen dauerhaften Schlüssel im Admin Dashboard.',
      actStatusHwMismatch: 'Hardware-Änderung erkannt. Fordern Sie in Hummingbird Device Seal einen neuen 30-Tage-Übergangsschlüssel an und fügen Sie ihn unten ein.',
      actStatusExpired: 'Übergangsschlüssel abgelaufen. Dienste bleiben gesperrt, bis ein dauerhafter Aktivierungsschlüssel hinterlegt ist.',
      actStatusMissing: 'Noch kein aktiver Geräteschlüssel. Öffnen Sie Hummingbird Device Seal mit Ihrem Hardware-Hash, um einen 30-Tage-Übergangsschlüssel zu erzeugen.',
      actHashLabel: 'Hardware-Hash',
      actHashCalc: 'Wird berechnet…',
      actSealLabel: 'Schlüsseldienst',
      actSealOpen: 'Hummingbird Device Seal öffnen',
      actSealUnconfigured: 'Adresse für Hummingbird Device Seal noch nicht gemeldet.',
      actSecretLabel: 'Signierter Geräteschlüssel (30 Tage temporär oder dauerhaft)',
      actSecretHint: 'Erzeugen Sie über Hummingbird Device Seal einen gerätesignierten Schlüssel und fügen Sie ihn hier ein.',
      actSecretPh: 'HBS1…',
      actApply: 'Geräteschlüssel anwenden',
      actGetTemp: '30-Tage-Schlüssel anfordern',
      actErrRefused: 'Der Geräteschlüssel wurde für diesen Host nicht akzeptiert. Prüfen Sie, ob er zum Hardware-Hash oben passt, und wählen Sie erneut Geräteschlüssel anwenden.',
      actErrGeneric: 'Der Geräteschlüssel konnte nicht angewendet werden. Fordern Sie in Hummingbird Device Seal einen neuen Schlüssel an und wählen Sie erneut Geräteschlüssel anwenden.',
      // First tenant & customer card
      ftH: 'Erster Mandant & Kunde',
      ftBadgeConfigured: 'Gespeichert',
      ftBadgePending: 'Noch nicht gespeichert',
      ftHint: 'Erstellt den ersten Mandanten für das Admin Dashboard und sendet Kundenangaben samt aktivierten Modulen an Hummingbird Device Seal.',
      ftNameLabel: 'Mandantenname', ftNamePh: 'z. B. Werk Nord',
      ftSlugLabel: 'Mandanten-Kurzname', ftSlugPh: 'wird automatisch erzeugt, wenn leer',
      ftCompanyLabel: 'Firmenname', ftCompanyPh: 'Offizieller Firmenname',
      ftEmailLabel: 'Kontakt-E-Mail', ftEmailPh: 'ops@plant-north.invalid',
      ftCountryLabel: 'Land', ftCountryPh: 'DE',
      ftNotesLabel: 'Hinweise', ftNotesPh: 'Werk- oder Standortangaben',
      ftSave: 'Ersten Mandanten speichern',
      // Deployment mode & release source card
      depH: 'Bereitstellungsmodus & Release-Quelle',
      depBadgeOnline: 'Online-DMZ-SVN',
      depBadgeOffline: 'Offline-Ordner',
      depDmzLabel: 'DMZ-SVN-Server',
      depLegacyLabel: 'Legacy Coredaemon',
      depLegacyOnly: 'Nur nativ (gesperrt)',
      depModeLabel: 'Installationsmodus der Hummingbird-Suite (Admin Dashboard, User Management, BDC, CoreDaemon v2)',
      depModeDocker: 'Docker (empfohlen)',
      depModeNative: 'Nativ (Windows-Dienst / Host)',
      depSourceLabel: 'Paketquelle (Online-DMZ-SVN oder lokaler Offline-Ordner)',
      depSourceOnline: 'Online-DMZ-SVN',
      depSourceOffline: 'Offline-Ordner (ohne Internet)',
      depOffFolderLabel: 'Ordner für Offline-Pakete',
      depOffFolderPh: 'z. B. C:\\OM\\OfflineReleases',
      depOffVerify: 'Offline-Ordner prüfen',
      depOffValid: '{n} Paketdatei(en) gefunden',
      depOffMissing: 'In diesem Ordner wurde kein gültiges Release-Paket gefunden. Geben Sie einen Ordner mit full.zip, patch.zip oder release-manifest.json an und wählen Sie Offline-Ordner prüfen.',
      depRunChecks: 'Host-Prüfungen ausführen'
    }
  };
  function t(key, vars) {
    var s = (STR[LANG] && STR[LANG][key]) || STR.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  function pct(n) { return LANG === 'de' ? n + ' %' : n + '%'; }
  // "A", "A and B", "A, B and C"
  function joinList(arr) {
    if (arr.length < 2) return arr.join('');
    return arr.slice(0, -1).join(', ') + ' ' + t('and') + ' ' + arr[arr.length - 1];
  }

  /* ---------------- helpers ---------------- */
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function $(id) { return document.getElementById(id); }
  function has(v) { return v !== null && v !== undefined && v !== ''; }
  function iconCls(svg) { return svg.replace('<svg', '<svg class="hs-icon"'); }
  // Make an inert, hidden layout-sizer copy of a card body so not-reported / refused states keep
  // the exact height of the populated card at every viewport width without exposing duplicate ids or controls.
  function sizerCopy(html) {
    return '<div data-on="false" aria-hidden="true" inert>' + html
      .replace(/\s(?:id|for|name|data-od-id|data-action|data-module|data-field|data-lc-repo|data-group|role|aria-live|aria-labelledby|aria-describedby|aria-label)="[^"]*"/g, '')
      .replace(/<(button|input|textarea|a)\b/g, '<$1 tabindex="-1" disabled') + '</div>';
  }

  var ICON = {
    passed: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5 8.2l2 2 4-4.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    refused: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.2 1.8h5.6l3.4 3.4v5.6l-3.4 3.4H5.2l-3.4-3.4V5.2z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.8 5.8l4.4 4.4M10.2 5.8l-4.4 4.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    unknown: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.6l6.4 6.4L8 14.4 1.6 8z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M6.6 6.6a1.5 1.5 0 1 1 2 1.4c-.4.2-.6.5-.6.9v.3M8 11v.1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    notrun: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2.4 2.2"/></svg>',
    skipped: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4.5l4 3.5-4 3.5zM8.5 4.5l4 3.5-4 3.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.4l3 3 6-6.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cross: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    query: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 6a2 2 0 1 1 2.6 1.9c-.4.2-.6.5-.6 1v.4M8 11.6v.1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    info: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 7.2v4M8 4.8v.1" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    link: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9 3h4v4M13 3L7.5 8.5M11 9.5V13H3V5h3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    flag: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 14V2.5M3.5 3h8l-1.6 3 1.6 3h-8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    clock: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.5V8l2.4 1.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    shield: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8l5 1.9v4c0 3.1-2.1 5.5-5 6.5-2.9-1-5-3.4-5-6.5v-4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.8 8l1.6 1.6 2.9-3.1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    shieldOff: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8l5 1.9v4c0 3.1-2.1 5.5-5 6.5-2.9-1-5-3.4-5-6.5v-4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-dasharray="2.4 2"/></svg>'
  };

  // Normalise any server spelling (not-run, notRun, NOT_RUN …) to one key.
  function stateKey(s) {
    var k = String(s == null ? '' : s).toLowerCase().replace(/[^a-z]/g, '');
    if (k === 'passed' || k === 'pass') return 'passed';
    if (k === 'refused' || k === 'failed') return 'refused';
    if (k === 'notrun') return 'notrun';
    if (k === 'skipped' || k === 'notsupported') return 'skipped';
    if (k === 'running' || k === 'pending' || k === 'inprogress') return 'running';
    return 'unknown';
  }
  var LABEL_KEY = { passed: 'stPassed', refused: 'stRefused', notrun: 'stNotrun', unknown: 'stUnknown', skipped: 'stSkipped', running: 'stRunning' };
  function label(k) { return t(LABEL_KEY[k]); }

  // A running step has no status tone of its own: it uses the not-run tone with the clock shape and the word Running.
  function badge(state) {
    var k = stateKey(state);
    var raw = has(state) && k === 'unknown' && String(state).toLowerCase() !== 'unknown' ? ' (' + esc(state) + ')' : '';
    var tone = k === 'running' ? 'notrun' : k;
    return '<span class="hs-badge" data-state="' + tone + '">' + (k === 'running' ? ICON.clock : ICON[k]) + '<span>' + label(k) + raw + '</span></span>';
  }
  function chip(code) { return has(code) ? '<code class="hs-code">' + esc(code) + '</code>' : ''; }
  // Plan words shown in the reader's language. A value this page does not know reads
  // "Unknown (value)", the same rule as the status badge, so no raw state word stands alone.
  function planWord(v) {
    var k = String(v).toLowerCase().replace(/[^a-z]/g, '');
    if (k === 'idle' || k === 'notstarted') return t('planIdle');
    if (/^(passed|pass|refused|failed|notrun|skipped|notsupported|unknown|running|pending|inprogress)$/.test(k)) return label(stateKey(v));
    return t('stUnknown') + ' (' + v + ')';
  }
  // Module and repository kinds the program reports, in the reader's language; other kinds read as reported.
  function kindWord(v) { var k = 'kind_' + String(v).toLowerCase(); return STR.en[k] ? t(k) : v; }

  var STAGE_KEY = {
    access: 'stage_access', 'access-context': 'stage_access',
    prerequisites: 'stage_prerequisites',
    docker: 'stage_docker', 'docker-readiness': 'stage_docker',
    singleton: 'stage_singleton', 'singleton-ownership': 'stage_singleton',
    release: 'stage_release', 'release-evidence': 'stage_release',
    services: 'stage_services',
    admin: 'stage_admin', 'admin-setup': 'stage_admin'
  };
  var FIX_KEY = {
    prerequisites: 'fix_prerequisites',
    docker: 'fix_docker', 'docker-readiness': 'fix_docker',
    singleton: 'fix_singleton', 'singleton-ownership': 'fix_singleton',
    release: 'fix_release', 'release-evidence': 'fix_release'
  };
  var STEP_KEY = { 'Host facts': 'step_host', 'Docker qualification': 'step_docker', 'Singleton ownership': 'step_singleton', 'Release evidence': 'step_release', 'Service start': 'step_start', 'Health gate': 'step_health', 'Access gate': 'step_access' };
  function stageName(s) { return STAGE_KEY[s.id] ? t(STAGE_KEY[s.id]) : s.name; }
  function stepName(p) { return STEP_KEY[p.step] ? t(STEP_KEY[p.step]) : p.step; }

  /* ---------------- preview sample ---------------- */
  function sampleState() {
    function st(order, step, state, code) { return { order: order, step: step, state: state, code: code || null }; }
    function lr(repo, group, kind, version) { return { repo: repo, group: group, kind: kind, version: version, selected: true }; }
    var NR = 'setup_step_not_run';
    return {
      schemaVersion: 1,
      stages: [
        { order: 1, id: 'access', name: 'Access & context', steps: [] },
        { order: 2, id: 'prerequisites', name: 'Prerequisites', steps: [st(1, 'Host facts', 'passed')] },
        { order: 3, id: 'docker', name: 'Docker readiness', steps: [st(2, 'Docker qualification', 'passed')] },
        { order: 4, id: 'singleton', name: 'Singleton ownership', steps: [st(3, 'Singleton ownership', 'refused', 'setup_singleton_conflict')] },
        { order: 5, id: 'release', name: 'Release evidence', steps: [st(4, 'Release evidence', 'not-run', NR)] },
        { order: 6, id: 'services', name: 'Services', steps: [st(5, 'Service start', 'not-run', NR), st(6, 'Health gate', 'not-run', NR)] },
        { order: 7, id: 'admin', name: 'Admin setup', steps: [st(7, 'Access gate', 'not-run', NR)] }
      ],
      plan: {
        state: 'refused', setupId: 'preview-0001', outcome: 'refused',
        code: 'setup_singleton_conflict', firstRefusingStep: 'singleton-ownership',
        nextStep: null, executorDisabled: true, errorCode: null
      },
      prerequisites: { state: 'passed', isBusy: false, errorCode: null, observed: { os: 'linux', architecture: 'x64', freeSpace: null } },
      interview: {
        statusKey: 'statusReadback', statusLine: 'Readback loaded: 3 modules. Answer each module, then confirm.',
        readbackCode: 'readback_loaded', refusalCode: null, confirmed: false, hasAnswers: true,
        submitConfigured: true, canSubmit: false, isSubmitting: false, submitted: false,
        submitStatus: null, submitReceiptId: null,
        rows: [
          { moduleId: 'm-1', moduleName: 'CoreDaemon', moduleKind: 'service', product: 'CoreDaemon v2', mode: 'docker', nativePath: '' },
          { moduleId: 'm-2', moduleName: 'Admin Dashboard', moduleKind: 'web', product: 'Admin Dashboard', mode: 'docker', nativePath: '' },
          { moduleId: 'm-3', moduleName: 'HB filesystem', moduleKind: 'native', product: 'Hummingbird filesystem', mode: 'native', nativePath: '/opt/hummingbird' }
        ]
      },
      legacyCoredaemon: {
        packageName: 'HummingBird_7.45.23-0.zip', totalCount: 15, selectedCount: 15,
        repos: [
          lr('CoreDaemon', 'base', 'Runtime', '7.45.23-0'),
          lr('DesktopAppPlus', 'base', 'Runtime', '7.45.23-0'),
          lr('NativeFrame', 'base', 'Runtime', '1.11.9-0'),
          lr('WEB', 'web', 'Web', '7.45.23-0'),
          lr('WEB7', 'web', 'Web', '1.11.9-0'),
          lr('-SM-ERP_Functionalities', 'sm', 'Java', '1.0.1-0'),
          lr('-SM-SI-hyperMILL', 'sm', 'Python', '1.2.0-0'),
          lr('-SM-ToolLogistics_Functionalities', 'sm', 'Java', '1.0.4-0'),
          lr('-SM-SystemChecks', 'sm', 'Python', '1.1.0-0'),
          lr('-XA-Administration', 'xa', 'Web', '1.11.9-0'),
          lr('-XA-StructureSurfer', 'xa', 'Web', '1.4.2-0'),
          lr('-XA-ApplicationContainerFunctions', 'xa', 'Web', '1.0.1-0'),
          lr('-XP-DashBoard', 'xp', 'Web', '1.3.0-0'),
          lr('-XP-Scheduler', 'xp', 'Web', '1.2.5-0'),
          lr('-XP-WScan', 'xp', 'Web', '1.0.1-0')
        ]
      },
      installScope: {
        choice: 'full',
        modules: [
          { id: 'runtime', base: true, needs: [] },
          { id: 'coredaemon', needs: [] },
          { id: 'users', needs: [] },
          { id: 'admin', needs: ['users'] },
          { id: 'sync', needs: ['admin', 'users'] },
          { id: 'nexus', needs: [] },
          { id: 'bdc', needs: ['coredaemon'] }
        ],
        run: { state: 'idle', pct: 0, phase: null }
      },
      releaseSecurity: {
        state: 'on', installation: 'HB-INST-4F7A-2291', host: 'plant-host-01', bound: true,
        signatureChecked: true, keyHeld: true, refused: null
      },
      adminSetupUrl: null,
      gates: { canInstall: false, executionAllowed: false },
      respectReducedMotion: false
    };
  }

  // Scene fixtures: each scene changes only what it shows, on top of the sample.
  // Scenes that open another stage set app.selected; scenes of the connection and of
  // the program's answers are handled in boot() and enterFallback().
  function stageIdx(s, id) { var i = -1; s.stages.forEach(function (g, n) { if (g.id === id) i = n; }); return i; }
  function applyScene(s) {
    if (SCENE === 'full') return s;
    if (SCENE === 'not-evaluated') {
      // Setup has not run the plan yet: no stage has a step, nothing is observed on the host,
      // and the Prerequisites stage is open.
      s.stages.forEach(function (g) { g.steps = []; });
      s.plan = { state: 'idle', setupId: null, outcome: null, code: null, nextStep: null, executorDisabled: false, errorCode: null };
      s.prerequisites = { state: null, isBusy: false, errorCode: null, observed: null };
      app.selected = 1;
      return s;
    }
    var NR = 'setup_step_not_run';
    function set(stageId, idx, state, code) {
      s.stages.forEach(function (g) { if (g.id === stageId) { g.steps[idx].state = state; g.steps[idx].code = code === undefined ? null : code; } });
    }
    if (SCENE === 'legacy-components') { app.lc.open = true; return s; }
    if (SCENE === 'legacy-filter-empty') { app.lc.open = true; app.lc.filter = 'hyperCAD'; return s; }
    if (SCENE === 'legacy-no-package-name') { s.legacyCoredaemon.packageName = null; return s; }
    // The refused change is named from the request the page sent: here the Native path of HB filesystem.
    if (SCENE === 'request-refused') { app.banner = { tone: 'refused', path: '/api/interview/answer', body: { moduleId: 'm-3', field: 'nativePath' }, code: 'answer_refused' }; return s; }
    if (SCENE === 'program-lost') { app.lost = true; app.banner = { tone: 'unknown', title: t('lostTitle'), text: t('lostText'), lostBanner: true, reconnect: true, blocks: true }; return s; }
    if (SCENE === 'not-reported') { delete s.legacyCoredaemon; delete s.releaseSecurity; delete s.installScope; return s; }
    if (SCENE === 'copy-blocked') { app.copy = 'blocked'; return s; }
    // The refused stage screen with its first refusing step (Singleton ownership).
    if (SCENE === 'stage-refused') { app.selected = stageIdx(s, 'singleton'); return s; }
    // A step the program reported without a result: the stage reads Unknown and Install waits.
    if (SCENE === 'step-unknown') {
      set('singleton', 0, 'unknown', null);
      s.plan = { state: 'unknown', setupId: 'preview-0001', outcome: null, code: null, nextStep: null, executorDisabled: true, errorCode: null };
      app.selected = stageIdx(s, 'singleton');
      return s;
    }
    // The interview while the program takes the answers, refuses the readback, or has no server for answers.
    if (SCENE === 'interview-submitting') { s.interview.confirmed = true; s.interview.isSubmitting = true; s.interview.submitDone = 2; s.interview.submitTotal = 3; return s; }
    if (SCENE === 'submit-unconfigured') { s.interview.confirmed = true; s.interview.submitConfigured = false; return s; }
    if (SCENE === 'interview-refused') { s.interview.refusalCode = 'readback_refused'; s.interview.statusKey = null; s.interview.statusLine = null; s.interview.rows = []; s.interview.hasAnswers = false; return s; }
    // Prerequisites while the program checks the host: 2 of its 3 host checks are done.
    if (SCENE === 'host-checking') {
      set('prerequisites', 0, 'running', null);
      set('docker', 0, 'not-run', NR);
      set('singleton', 0, 'not-run', NR);
      // The footer counts setup steps (none done yet: 0%); the meter counts host checks (2 of 3: 67%).
      // Each percentage is labelled with what it measures.
      s.plan = { state: 'running', setupId: 'preview-0001', outcome: null, code: null, nextStep: 'Host facts', executorDisabled: false, errorCode: null, done: 0, total: 7 };
      s.prerequisites = { state: 'running', isBusy: true, checksDone: 2, checksTotal: 3, errorCode: null, observed: { os: 'linux', architecture: null, freeSpace: null } };
      app.selected = stageIdx(s, 'prerequisites');
      return s;
    }
    // Admin setup before the earlier stages passed: the program has not given the address yet.
    if (SCENE === 'admin-wait') { app.selected = stageIdx(s, 'admin'); return s; }
    // Interview done and every gate before install passed.
    s.interview.confirmed = true; s.interview.canSubmit = false; s.interview.submitted = true;
    s.interview.statusKey = 'statusSubmitted'; s.interview.statusLine = 'Answers submitted for 3 modules.';
    set('singleton', 0, 'passed'); set('release', 0, 'passed');
    s.plan = { state: 'passed', setupId: 'preview-0001', outcome: 'passed', code: null, nextStep: null, executorDisabled: false, errorCode: null };
    s.gates.canInstall = true;
    var sc = s.installScope;
    if (SCENE === 'solo-select' || SCENE === 'solo-installing' || SCENE === 'solo-installed' || SCENE === 'solo-unsigned') sc.choice = 'nexus';
    if (SCENE === 'solo-deps' || SCENE === 'solo-refused') sc.choice = 'sync';
    if (SCENE === 'solo-unsigned') {
      sc.run = { state: 'refused', pct: 0, phase: null, unsigned: { productId: 'nexus', version: '0.3.0', trust: 'unsigned-build-output' } };
    }
    if (SCENE === 'solo-installing') { sc.run = { state: 'running', pct: 62, phase: 'ph2' }; }
    if (SCENE === 'solo-installed') {
      sc.run = { state: 'done', pct: 100, phase: 'ph4' };
      set('services', 0, 'passed'); set('services', 1, 'passed'); set('admin', 0, 'passed');
    }
    if (SCENE === 'solo-refused') {
      sc.modules.forEach(function (m) { if (m.id === 'users') m.missing = true; });
    }
    if (SCENE === 'security-off') {
      s.releaseSecurity.state = 'off'; s.releaseSecurity.bound = false;
      s.releaseSecurity.signatureChecked = false; s.releaseSecurity.keyHeld = false;
    }
    if (SCENE === 'security-refused') {
      s.releaseSecurity.refused = { release: '2.6.0', boundTo: 'HB-INST-9C21-0457' };
      set('release', 0, 'refused');
      s.plan = { state: 'refused', setupId: 'preview-0001', outcome: 'refused', code: null, nextStep: null, executorDisabled: false, errorCode: null };
      s.gates.canInstall = false;
    }
    // Services stage: the plan reached Service start and is still working on it.
    if (SCENE === 'services-pending') {
      set('services', 0, 'running', null); set('services', 1, 'not-run', NR); set('admin', 0, 'not-run', NR);
      s.plan = { state: 'running', setupId: 'preview-0001', outcome: null, code: null, nextStep: 'Service start', executorDisabled: false, errorCode: null, done: 4, total: 7 };
      s.gates.canInstall = false;
      app.selected = stageIdx(s, 'services');
    }
    // Admin setup stage: every gate passed and the program reported the setup address.
    if (SCENE === 'admin-open') {
      set('services', 0, 'passed'); set('services', 1, 'passed'); set('admin', 0, 'passed');
      s.adminSetupUrl = 'https://plant-host-01:8443/setup';
      app.selected = stageIdx(s, 'admin');
    }
    if (SCENE === 'admin-credentials') {
      set('services', 0, 'passed'); set('services', 1, 'passed'); set('admin', 0, 'passed');
      s.adminSetupUrl = 'https://plant-host-01:8443/setup';
      s.adminCredentials = {
        userManagerUrl: 'https://plant-host-01:8444',
        username: 'hb-admin',
        password: 'Sample-Setup-Password-2026!',
        credentialsFilePath: 'C:\\OM\\Hummingbird\\admin-credentials.json'
      };
      app.selected = stageIdx(s, 'admin');
    }
    // Live-only card scenes (sample state only; never call the setup program).
    var sampleHash = '7f8c2a1b9e4d036f5a2c8d1e4b7a90f3c6e2d4a8b1f093c5e7a1b3d5f7092468';
    var sampleSeal = 'https://device-seal.plant.local:8088/';
    // Each combined scene shows one state of each of the three independent live cards
    // (Device activation, First tenant & customer, Deployment mode & release source).
    // The activation states replace the same badge and status line, so each one has its own scene.
    var ACT = {
      temporary: { valid: true, mode: 'temporary', daysRemaining: 24, expiresUtc: '2026-12-21', deviceHash: sampleHash, sealLink: sampleSeal },
      permanent: { valid: true, mode: 'permanent', deviceHash: sampleHash, sealLink: sampleSeal },
      expired: { valid: false, mode: '', reason: 'expired', deviceHash: sampleHash, sealLink: sampleSeal },
      hardwareMismatch: { valid: false, mode: '', reason: 'hardware_mismatch', hardwareChanged: true, deviceHash: sampleHash, sealLink: sampleSeal },
      error: { valid: false, mode: '', reason: 'missing', deviceHash: sampleHash, sealLink: sampleSeal }
    };
    var TENANT = {
      empty: { configured: false, lastPulseStatus: 'not_sent', tenantName: '', tenantSlug: '', companyName: '', contactEmail: '', country: '', notes: '' },
      filled: { configured: false, lastPulseStatus: 'not_sent', tenantName: 'Plant North', tenantSlug: 'plant-north', companyName: 'Nordwerk Fertigung GmbH', contactEmail: 'ops@plant-north.invalid', country: 'DE', notes: 'Main CNC hall' },
      saved: { configured: true, lastPulseStatus: 'sent', tenantName: 'Plant North', tenantSlug: 'plant-north', companyName: 'Nordwerk Fertigung GmbH', contactEmail: 'ops@plant-north.invalid', country: 'DE', notes: 'Main CNC hall' }
    };
    var DEPLOY = {
      online: { suiteMode: 'docker', releaseServer: { kind: 'dmz-svn', url: 'https://svn.openmind-tech.com/svn/hb-delivery' } },
      offlineValid: { suiteMode: 'native', releaseServer: { kind: 'offline', url: 'https://svn.openmind-tech.com/svn/hb-delivery', offlineFolder: 'C:\\OM\\OfflineReleases', offlineFolderValid: true, offlineFilesCount: 4 } },
      offlineMissing: { suiteMode: 'native', releaseServer: { kind: 'offline', url: 'https://svn.openmind-tech.com/svn/hb-delivery', offlineFolder: 'C:\\OM\\OfflineReleases', offlineFolderValid: false, offlineFilesCount: 0 } }
    };
    var LIVE = {
      'security-on': { act: 'permanent', tenant: 'filled', dep: 'offlineValid' },
      'security-off': { act: 'temporary', tenant: 'empty', dep: 'online' },
      'live-expired': { act: 'expired', tenant: 'saved', dep: 'offlineMissing' },
      'live-hardware-changed': { act: 'hardwareMismatch', tenant: 'saved', dep: 'online' },
      'live-activation-error': { act: 'error', tenant: 'filled', dep: 'offlineValid' }
    };
    var live = LIVE[SCENE];
    if (live) {
      s.deviceActivation = ACT[live.act];
      s.firstTenant = TENANT[live.tenant];
      s.deployment = DEPLOY[live.dep];
      if (s.deviceActivation.valid !== true) s.gates.canInstall = false;
      if (live.act === 'error') { app.activationSecret = 'HBS1.invalid-sample-signature'; app.activationError = 'activation_refused'; }
    }
    // Every gate passed, but the last change may not have reached the program: the banner blocks Install.
    if (SCENE === 'request-unknown') { app.banner = { tone: 'unknown', title: t('lostTitle'), text: t('noArrive'), reconnect: true, blocks: true }; }
    // Every step passed, but the program has not said that Install may run.
    if (SCENE === 'gates-unreported') {
      set('services', 0, 'passed'); set('services', 1, 'passed'); set('admin', 0, 'passed');
      s.gates.canInstall = null;
    }
    return s;
  }

  /* ---------------- network ---------------- */
  function request(method, path, body, signal) {
    var headers = { 'Accept': 'application/json' };
    if (KEY) headers['X-Setup-Key'] = KEY;
    var init = { method: method, headers: headers, cache: 'no-store', credentials: 'same-origin' };
    if (signal) init.signal = signal;
    if (body !== undefined) { headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(body); }
    return fetch(path, init).then(function (res) {
      return res.text().then(function (text) {
        var json = null;
        try { json = text ? JSON.parse(text) : null; } catch (e) { json = null; }
        return { ok: res.ok, status: res.status, json: json };
      });
    });
  }

  function looksLikeState(j) { return j && typeof j === 'object' && Array.isArray(j.stages); }

  /* One request with a completion percentage. The request is sent at once; while it runs
     the percentage is the share of its wait limit (CONNECT_MS) that has passed, and it is
     100 % when the answer arrives. minMs keeps a user-started attempt visible long enough
     to be seen. Without a request (preview) the meter covers minMs only. */
  var CONNECT_MS = 8000;
  function attempt(minMs, onTick, onEnd, method, path, body) {
    var t0 = Date.now(), done = false, result = null;
    var ctl = window.AbortController ? new AbortController() : null;
    var stop = setTimeout(function () { if (ctl) ctl.abort(); }, CONNECT_MS);
    function tick() {
      var el = Date.now() - t0, end = done && el >= minMs;
      onTick(end ? 100 : Math.min(99, Math.round(el / CONNECT_MS * 100)));
      if (end) { clearInterval(timer); onEnd(result); }
    }
    var timer = setInterval(tick, 100);
    var sent = path === null ? Promise.resolve(null) : request(method || 'GET', path || '/api/state', body, ctl && ctl.signal);
    sent.then(function (r) { result = r; }, function () { result = false; })
      .then(function () { clearTimeout(stop); done = true; tick(); });
  }

  function boot() {
    applyChrome();
    if (SCENE === 'connecting') {
      app.connPct = 40;
      if (!KEY) $('hs-sample').hidden = false;
      renderLoading();
      renderFooter();
      return;
    }
    if (SCENE === 'no-key') return fatal('key');
    if (SCENE === 'program-down') return fatal('down');
    // Without a setup key this is the design preview: show the labelled sample at once and send no
    // request (the setup program always opens this page with ?k=<key>).
    if (!KEY) return enterFallback();
    connect(0);
  }

  function connect(minMs) {
    app.mode = 'loading'; app.connPct = 0;
    renderLoading(); renderFooter();
    attempt(minMs, function (p) { app.connPct = p; renderConn(); setMeter($('hs-load'), p); }, function (r) {
      if (r && r.status === 403) return fatal('key');
      if (r && r.ok && looksLikeState(r.json)) { app.mode = 'live'; showLayout(); apply(r.json); startPolling(); return; }
      enterFallback();
    });
  }

  // Meter markup shared by install, check again, connection and the Services stage.
  function meterHtml(id, aria, p, phase) {
    return '<div id="' + id + '" data-od-id="' + id.replace(/^hs-/, '') + '-meter">' +
      '<div class="hs-meter__track" role="progressbar" aria-label="' + esc(aria) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '" aria-valuetext="' + esc(pct(p) + (phase ? ', ' + phase : '')) + '">' +
      '<progress class="hs-meter__bar" max="100" value="' + p + '" aria-hidden="true" tabindex="-1"></progress></div>' +
      '<div class="hs-meter__row"><span class="hs-meter__phase">' + esc(phase || '') + '</span><span class="hs-meter__pct" aria-hidden="true">' + esc(pct(p)) + '</span></div></div>';
  }
  function setMeter(root, p, phase) {
    var track = root && root.querySelector('[role="progressbar"]');
    if (!track) return;
    var ph = root.querySelector('.hs-meter__phase');
    if (phase != null && ph) ph.textContent = phase;
    track.setAttribute('aria-valuenow', String(p));
    track.setAttribute('aria-valuetext', pct(p) + (ph && ph.textContent ? ', ' + ph.textContent : ''));
    root.querySelector('.hs-meter__bar').value = p;
    root.querySelector('.hs-meter__pct').textContent = pct(p);
  }

  // First screen while the setup program has not answered yet.
  // Keep the two-column layout and stage rail in place so the panel head never shifts when the state loads.
  function renderLoading() {
    renderConn();
    showLayout();
    var list = sampleState().stages;
    $('hs-stepper').innerHTML = list.map(function (s, i) {
      var name = stageName(s);
      return '<li class="hs-stage" data-tone="notrun">' +
        '<button type="button" class="hs-stage__btn" disabled aria-label="' + esc(t('stageAria', { n: s.order || i + 1, name: name, state: t('notEvaluated') })) + '">' +
        '<span class="hs-stage__mark" aria-hidden="true">' + esc(String(s.order || i + 1)) + '</span>' +
        '<span class="hs-stage__text" aria-hidden="true"><span class="hs-stage__name">' + esc(name) + '</span>' +
        '<span class="hs-stage__sum">' + esc(t('notEvaluated')) + '</span></span></button></li>';
    }).join('');
    var cur = document.querySelector('.hs-rail__current');
    if (!cur) { cur = document.createElement('p'); cur.className = 'hs-rail__current'; cur.setAttribute('aria-hidden', 'true'); $('hs-stepper').parentNode.appendChild(cur); }
    cur.textContent = t('stageOf', { n: 1, total: list.length, name: stageName(list[0]) });
    $('hs-screen').innerHTML = '<div class="hs-panel-head"><h1 class="hs-h1" data-od-id="stage-title">' + esc(t('loadH')) + '</h1>' +
      '<p class="hs-lead">' + esc(t('loadText')) + '</p></div>' +
      '<section class="hs-card" aria-busy="true" data-od-id="connecting">' + meterHtml('hs-load', t('connAria'), app.connPct || 0, t('connLoading')) + '</section>';
  }
  function showLayout() {
    $('hs-stepper').parentNode.hidden = false;
    document.querySelector('.hs-layout').classList.remove('hs-layout--single');
  }

  // Static page text in the reader's language.
  function applyChrome() {
    document.documentElement.lang = LANG;
    document.title = t('docTitle');
    document.querySelector('.hs-skip').textContent = t('skip');
    document.querySelector('.hs-brand__by').textContent = t('poweredBy');
    $('hs-sample-text').innerHTML = '<strong>' + esc(t('sampleTitle')) + '</strong> ' + esc(t('sampleText'));
    $('hs-foot-note').textContent = t('footNote');
    document.querySelector('.hs-rail').setAttribute('aria-label', t('stagesNav'));
    $('hs-install').textContent = t('install');
    renderConn();
  }

  // With a setup key in the address this is a real run: say the program is not
  // running. Without a key (design preview) show the labelled sample.
  function enterFallback() {
    if (KEY || SCENE === 'program-down') return fatal('down');
    app.mode = 'preview';
    showLayout();
    $('hs-sample').hidden = false;
    apply(applyScene(sampleState()));
  }

  function poll() {
    if (app.mode !== 'live' || document.visibilityState !== 'visible' || app.inflight) return;
    request('GET', '/api/state').then(function (r) {
      if (r.status === 403) { setBanner({ tone: 'refused', title: t('keyMissing'), blocks: true, keyBanner: true }); render(true); return; }
      if (r.ok && looksLikeState(r.json)) {
        if (app.lost) { app.lost = false; if (app.banner && app.banner.lostBanner) app.banner = null; }
        apply(r.json);
        return;
      }
      markLost();
    }).catch(markLost);
  }
  function markLost() {
    if (!app.lost) {
      app.lost = true;
      setBanner({ tone: 'unknown', title: t('lostTitle'), text: t('lostText'), lostBanner: true, reconnect: true, blocks: true });
      render(true);
    }
    renderConn();
  }
  var pollTimer = null;
  function startPolling() {
    if (pollTimer) return;
    pollTimer = setInterval(poll, POLL_MS);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') poll(); });
  }

  /* The operator's opt-in for unsigned build output holds only while the program holds a plan of that module
     (or is still answering one, or runs its job). It ends on a plan refused for another reason, a finished job of
     that module, no plan at all (cleared, for example from another window), or a plan of another module. */
  function dropStaleOptIn(solo) {
    if (!app.acceptUnsigned || !solo) return;
    var plan = solo.plan, job = currentJob(solo), mod = app.acceptUnsigned;
    if (job && job.productId === mod && job.running) return;
    if (app.soloOpen > 0 && (!plan || plan.productId === mod)) return;   // a plan of this module is on its way
    if (!plan || plan.productId !== mod) { app.acceptUnsigned = null; app.optInResent = false; return; }
    if (plan.outcome === 'refused' && plan.code !== 'solo_release_unsigned') app.acceptUnsigned = null;
    else if (job && job.productId === mod && !job.running) app.acceptUnsigned = null;
  }

  /* Install carries the opt-in only while the program shows an accepted plan of that module that was made with it:
     a planned unsigned release of the module, with the opt-in still held. */
  function optInVisible(productId) {
    var solo = app.state && app.state.soloInstall, plan = solo && solo.plan;
    return !!(app.acceptUnsigned === productId && plan && plan.productId === productId && plan.outcome !== 'refused'
      && plan.release && plan.release.trust !== 'publisher-signed' && !currentJob(solo));
  }

  /* The program can hold an older unsigned refusal while the opt-in is held and no plan request is open: it keeps
     the plan that finished last, and a plan with the opt-in can be refused before planning (busy, release source)
     with the old state. The plan with the opt-in is then sent once more; if the program still answers with the
     unsigned refusal, the opt-in ends, so the page never waits with nothing pending. */
  function settleOptIn(solo) {
    if (!app.acceptUnsigned || !solo || app.soloOpen > 0 || app.mode !== 'live') return;
    var plan = solo.plan;
    if (plan && plan.productId === app.acceptUnsigned && plan.outcome !== 'refused') { app.optInResent = false; return; }
    if (!plan || plan.productId !== app.acceptUnsigned || plan.outcome !== 'refused' || plan.code !== 'solo_release_unsigned' || currentJob(solo)) return;
    if (app.optInResent) { app.acceptUnsigned = null; app.optInResent = false; return; }
    app.optInResent = true;
    write('/api/solo/plan', soloBody(app.acceptUnsigned));
  }

  /* The solo job that describes the page now. The setup program drops the plan when a job starts and refuses a
     plan while a job runs, so a plan next to a finished job is newer than that job: the finished job is history. */
  function currentJob(solo) {
    var job = solo && solo.job;
    if (!job) return null;
    return job.running || !solo.plan ? job : null;
  }

  /* Solo plan and clear requests are numbered; only the answer to the latest one is applied, so a slow answer
     to an earlier choice (for example before a fast untick and tick) never overwrites a newer one. */
  function soloSeqFor(path) {
    return path === '/api/solo/plan' || path === '/api/solo/clear' ? ++app.soloSeq : null;
  }

  /* The body of a solo plan or install request. acceptUnsignedBuildOutput is sent only after the operator
     confirmed unsigned build output for exactly this module (solo-unsigned); it is never set by default. */
  function soloBody(productId) {
    var b = { productId: productId };
    if (app.acceptUnsigned && app.acceptUnsigned === productId) b.acceptUnsignedBuildOutput = true;
    return b;
  }

  function write(path, body) {
    if (app.mode !== 'live') {
      // Preview: nothing is sent. The status line beside the control that was used
      // says so in place; no banner is added, so nothing on the page moves.
      app.previewFor = path;
      renderFooter();
      // Change only the status line that belongs to this action, in place; the screen is not rebuilt.
      var target = /^\/api\/interview\//.test(path) ? '[data-od-id="interview-status"] span'
        : path === '/api/install/recheck' ? (document.querySelector('[data-od-id="scope-unsigned"][data-on="true"]') ? '[data-od-id="scope-unsigned-message"] span' : '[data-od-id="scope-refusal"] .hs-statusline span') : null;
      var el = target && document.querySelector(target);
      if (el) el.textContent = t('previewOnly');
      return Promise.resolve(null);
    }
    var seq = soloSeqFor(path);
    app.inflight++;
    if (seq !== null) app.soloOpen++;
    return request('POST', path, body).then(function (r) {
      app.inflight--;
      if (seq !== null) app.soloOpen--;
      if (seq !== null && seq !== app.soloSeq) return null;   // a newer solo request is on its way
      return answered(path, body, r);
    }, function () {
      app.inflight--;
      if (seq !== null) app.soloOpen--;
      if (seq !== null && seq !== app.soloSeq) return null;
      return answered(path, body, false);
    });
  }
  /* The program's answer to a write. A refused change names the change and its card (a note);
     no answer at all, or a missing key, blocks Install until it is resolved. */
  function answered(path, body, r) {
    if (r && r.ok && looksLikeState(r.json)) { apply(r.json, true); return r.json; }
    if (r && r.json && looksLikeState(r.json.state)) { apply(r.json.state, true); }
    else if (r && looksLikeState(r.json)) { apply(r.json, true); }
    if (r && r.status === 403) setBanner({ tone: 'refused', title: t('keyMissing'), blocks: true, keyBanner: true });
    else if (r) setBanner({ tone: 'refused', path: path, body: body, code: (r.json && r.json.code) || null, text: (r.json && r.json.message) || null });
    else setBanner({ tone: 'unknown', title: t('lostTitle'), text: t('noArrive'), reconnect: true, blocks: true });
    render(true);
    return null;
  }

  // Which change a request made and the card it lives in, so a refusal can name them.
  function describeChange(path, body) {
    body = body || {};
    var iv = { card: t('ivH'), target: 'hs-sec-interview' };
    if (path === '/api/interview/answer') {
      var row = (((app.state || {}).interview || {}).rows || []).filter(function (x) { return x.moduleId === body.moduleId; })[0];
      var field = body.field === 'nativePath' ? t('nativePath') : body.field === 'product' ? t('product') : t('chg_mode');
      iv.change = t('chg_answer', { field: field, module: row ? row.moduleName : t('unknown') });
      return iv;
    }
    if (path === '/api/interview/readback') { iv.change = t('chg_readback'); return iv; }
    if (path === '/api/interview/confirm') { iv.change = t('chg_confirm'); return iv; }
    if (path === '/api/interview/submit') { iv.change = t('chg_submit'); return iv; }
    if (path === '/api/legacy-coredaemon/selection') return { change: t('chg_legacy'), card: t('lcH'), target: 'hs-sec-legacy' };
    if (path === '/api/install/scope' || path === '/api/solo/plan') {
      var sid = body.productId || body.scope;
      var m = !sid || sid === 'full' ? null : modById(sid);
      return { change: t('chg_scope', { name: m ? modName(m) : t('scopeFull') }), card: t('scopeH'), target: 'hs-sec-scope' };
    }
    if (path === '/api/install/recheck' || path === '/api/solo/clear') return { change: t('chg_recheck'), card: t('scopeH'), target: 'hs-sec-scope' };
    if (path === '/api/install' || path === '/api/setup/install' || path === '/api/solo/install') return { change: t('chg_install'), card: t('card_footer'), target: null };
    return null;
  }

  /* ---------------- state ---------------- */
  function apply(s, force) {
    app.state = s;
    dropStaleOptIn(s.soloInstall);
    settleOptIn(s.soloInstall);
    document.documentElement.classList.toggle('hs-reduce-motion', !!s.respectReducedMotion);
    var json = JSON.stringify(s);
    var changed = json !== app.lastJson;
    app.lastJson = json;
    if (app.selected === null) app.selected = 0;
    var sc = scope();
    if (sc && (app.choice === null || app.mode === 'live')) app.choice = has(sc.choice) ? sc.choice : 'full';
    // The opt-in belongs to one chosen module; when the program's state moves the choice away, it ends.
    if (app.acceptUnsigned && app.choice !== app.acceptUnsigned) { app.acceptUnsigned = null; app.optInResent = false; }
    lcSync();
    renderConn();
    renderFooter();
    if (changed || force) render(false);
  }

  function stages() { return (app.state && Array.isArray(app.state.stages)) ? app.state.stages.slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); }) : []; }
  function stageSteps(stage) { return Array.isArray(stage && stage.steps) ? stage.steps.slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); }) : []; }
  function allSteps() { var out = []; stages().forEach(function (s, i) { stageSteps(s).forEach(function (p) { out.push({ stageIndex: i, step: p }); }); }); return out; }

  // First step in plan order that did not pass (skipped steps are not the cause).
  function firstNotPassed() {
    var list = allSteps();
    for (var i = 0; i < list.length; i++) {
      var k = stateKey(list[i].step.state);
      if (k === 'refused' || k === 'unknown') return list[i];
      if (k === 'notrun' || k === 'running') return null;
    }
    return null;
  }

  function stageTone(stage, index) {
    var steps = stageSteps(stage);
    if (!steps.length) return index === 0 ? 'none' : 'notrun';
    var keys = steps.map(function (p) { return stateKey(p.state); });
    if (keys.indexOf('refused') >= 0) return 'refused';
    if (keys.indexOf('unknown') >= 0) return 'unknown';
    if (keys.indexOf('running') >= 0) return 'running';
    if (keys.every(function (k) { return k === 'passed'; })) return 'passed';
    if (keys.every(function (k) { return k === 'skipped'; })) return 'skipped';
    return 'notrun';
  }

  function planIdle() {
    var p = (app.state && app.state.plan) || {};
    return String(p.state || '').toLowerCase() === 'idle' && allSteps().length === 0;
  }

  function pendingWork() {
    var p = (app.state && app.state.plan) || {};
    var ps = String(p.state || '').toLowerCase();
    if (/^(running|pending|evaluating|starting|in.?progress|busy)$/.test(ps)) return true;
    return allSteps().some(function (x) { return stateKey(x.step.state) === 'running'; });
  }

  /* ---------------- install scope model ---------------- */
  function soloToInstallScope(solo) {
    if (!solo || !Array.isArray(solo.products) || !solo.products.length) return null;
    var present = Array.isArray(solo.presentOnHost) ? solo.presentOnHost : [];
    var modules = [{ id: 'runtime', base: true, needs: [], conflictsWith: [] }];
    solo.products.forEach(function (p) {
      var conflicts = Array.isArray(p.conflictsWith) ? p.conflictsWith.slice() : [];
      var activeConflicts = conflicts.filter(function (c) { return present.indexOf(c) >= 0; });
      modules.push({
        id: p.id,
        name: p.name,
        base: false,
        needs: Array.isArray(p.requires) ? p.requires.slice() : [],
        conflictsWith: conflicts,
        activeConflicts: activeConflicts,
        missing: p.available === false && present.indexOf(p.id) < 0
      });
    });
    var job = currentJob(solo);
    var plan = solo.plan;
    var run = { state: 'idle', pct: 0, phase: null, message: null, code: null };
    if (job) {
      var st = job.running ? 'running'
        : (job.status === 'installed' || job.status === 'committed' || (job.result && job.result.completed) ? 'done'
        : (job.status === 'refused' || (job.result && job.result.outcome === 'refused') ? 'refused' : 'idle'));
      run = {
        state: st,
        pct: typeof job.percent === 'number' ? job.percent : 0,
        phase: job.phase || null,
        message: (job.result && job.result.message) || null,
        code: (job.result && job.result.code) || null
      };
    } else if (plan && plan.outcome === 'refused') {
      run = {
        state: 'refused',
        pct: 0,
        phase: null,
        message: plan.message || null,
        code: plan.code || null
      };
    }
    // A plan refused only because the release is unsigned build output (solo-unsigned): the operator may
    // accept it explicitly. The trust value and version come from the refusal text the program sent.
    if (plan && plan.outcome === 'refused' && plan.code === 'solo_release_unsigned') {
      var um = /Release\s+\S+\s+(\S+)\s+declares trust '([^']*)'/.exec(plan.message || '');
      var rel = plan.release || null;
      run.unsigned = { productId: plan.productId || null, version: (rel && rel.version) || (um && um[1]) || '',
        trust: rel && typeof rel.trust === 'string' ? rel.trust : (um ? um[2] : '') };
    } else if (!job && plan && plan.outcome !== 'refused' && plan.release && plan.release.trust !== 'publisher-signed') {
      // Planned only because the operator accepted unsigned build output: the opt-in stays visible and reversible.
      run.unsigned = { productId: plan.productId || null, version: plan.release.version || '', trust: plan.release.trust || '', accepted: true };
    }
    var choice = (job && job.productId) || (plan && plan.productId) || app.choice || 'full';
    return { choice: choice, modules: modules, run: run, fromSolo: true };
  }
  function scope() {
    var sc = app.state && app.state.installScope;
    if (sc && Array.isArray(sc.modules) && sc.modules.length) return sc;
    return soloToInstallScope(app.state && app.state.soloInstall);
  }
  function modName(m) { return has(m.name) ? m.name : t('mod_' + m.id); }
  function modById(id) { var sc = scope(); return sc ? sc.modules.filter(function (m) { return m.id === id; })[0] : null; }
  function choosable() { var sc = scope(); return sc ? sc.modules.filter(function (m) { return !m.base; }) : []; }
  // Modules the current choice installs (chosen module first, then what it needs).
  function planIds(choice) {
    if (choice === 'full') return choosable().map(function (m) { return m.id; });
    var out = [], stack = [choice];
    while (stack.length) {
      var id = stack.shift();
      if (out.indexOf(id) >= 0) continue;
      var m = modById(id);
      if (!m) continue;
      out.push(id);
      (m.needs || []).forEach(function (d) { stack.push(d); });
    }
    return out;
  }
  function missingIds(choice) { return planIds(choice).filter(function (id) { var m = modById(id); return m && m.missing; }); }
  function runState() { var sc = scope(); return (sc && sc.run && sc.run.state) || 'idle'; }
  function scopeView() {
    var choice = app.choice || 'full';
    var ids = planIds(choice);
    var names = ids.map(function (id) { return modName(modById(id)); });
    var untouched = choosable().length - ids.length;
    var miss = missingIds(choice);
    return { choice: choice, ids: ids, names: names, untouched: untouched, missing: miss,
      chosenName: choice === 'full' ? t('scopeFull') : modName(modById(choice)) };
  }

  function security() { var r = app.state && app.state.releaseSecurity; return r && typeof r === 'object' ? r : null; }

  /* ---------------- render: chrome ---------------- */
  // The connection status always shows its word (also at phone width). While the page
  // connects, the status carries the completion percentage of the wait.
  function renderConn() {
    var el = $('hs-conn'), text = el.querySelector('.hs-conn__text');
    var map = { loading: 'connLoading', live: 'connLive', preview: 'connPreview', fatal: 'connFatal' };
    el.setAttribute('data-state', app.lost ? 'lost' : app.mode);
    text.textContent = app.lost ? t('connLost') : app.mode === 'loading' ? t('connLoading') + ' ' + pct(app.connPct || 0) : t(map[app.mode]);
  }

  // The first gate (stage in plan order) that did not pass, with the reason and its fix.
  // Device activation that is not valid blocks Install before any stage gate: its fix is in the
  // Device activation card on Access & context, so the gate points at that card.
  function activationGate() {
    var da = app.state && app.state.deviceActivation;
    if (!da || da.valid === true) return null;
    var ss = stages();
    return ss.length ? { index: 0, stage: ss[0], kind: 'activation', target: 'hs-sec-activation' } : null;
  }
  function failingGate() {
    var act = activationGate();
    if (act) return act;
    var first = firstNotPassed();
    if (first) {
      var st = stages()[first.stageIndex];
      var k = stateKey(first.step.state);
      return { index: first.stageIndex, stage: st, kind: k === 'refused' ? 'refused' : 'wait' };
    }
    var list = allSteps();
    for (var i = 0; i < list.length; i++) {
      if (stateKey(list[i].step.state) === 'running') return { index: list[i].stageIndex, stage: stages()[list[i].stageIndex], kind: 'running' };
      if (stateKey(list[i].step.state) === 'notrun') return { index: list[i].stageIndex, stage: stages()[list[i].stageIndex], kind: 'notrun' };
    }
    var ss = stages();
    if (!list.length && ss.length > 1) return { index: 1, stage: ss[1], kind: 'notrun' };
    return null;
  }
  function gateWhy(g) {
    if (g.kind === 'activation') return t('whyActivation');
    var name = stageName(g.stage);
    var fk = FIX_KEY[g.stage.id] || ('fix_' + g.stage.id);
    if (g.kind === 'refused') return t('whyGate', { stage: name, fix: STR.en[fk] ? t(fk) : t('fix_generic') });
    if (g.kind === 'running') return t('whyPending', { pct: pct(planPct()) });
    if (g.kind === 'wait') return t('whyWait', { stage: name });
    return t('whyNotRun', { stage: name });
  }
  // Share of the setup steps done: the program's own count when it reports one, otherwise passed steps of all steps.
  function planCount() {
    var p = (app.state && app.state.plan) || {};
    if (typeof p.done === 'number' && typeof p.total === 'number' && p.total > 0) return { done: p.done, total: p.total };
    var all = allSteps();
    return { done: all.filter(function (x) { return stateKey(x.step.state) === 'passed'; }).length, total: all.length };
  }
  function planPct() { var c = planCount(); return c.total ? Math.round(c.done / c.total * 100) : 0; }

  // The Install button is the one primary action of the screen whenever it can act.
  // When it cannot, the reason names what blocks it and, for a stage, links to that stage.
  function installView() {
    var g = (app.state && app.state.gates) || {};
    var v = { enabled: false, label: t('install'), why: '', gate: null };
    if (app.mode === 'fatal') { v.why = app.fatalKind === 'key' ? t('whyKey') : t('whyConn'); return v; }
    if (app.mode === 'loading') { v.why = t('whyConnecting'); return v; }
    if (app.lost) { v.why = t('whyLost'); return v; }
    // A banner whose severity is "blocks Install" disables Install until it is resolved.
    if (app.banner && app.banner.blocks) { v.why = app.banner.keyBanner ? t('whyKey') : t('whyUnsure'); return v; }
    if (g.installCompleted === true) {
      v.label = t('installed');
      v.why = t('whyInstalled');
      return v;
    }
    // A suite install runs as a job on the setup program: show its progress, and why it stopped when a module failed.
    var job = app.state && app.state.install;
    if (job && job.running === true) {
      v.label = t('installing');
      v.why = t('whyRun', { mod: (job.current && modById(job.current)) ? modName(modById(job.current)) : t('scopeFull'), pct: pct(job.percent || 0) });
      return v;
    }
    if (job && (job.status === 'failed' || job.status === 'refused') && (app.choice || 'full') === 'full') {
      v.enabled = g.canInstall === true;
      v.why = t('whySoloRefused', { msg: job.message || job.code || t('refusedAny') });
      return v;
    }
    var blocked = function () {
      var fg = failingGate();
      if (fg) { v.why = gateWhy(fg); v.gate = fg; } else v.why = t('whyNone');
      return v;
    };
    if (!scope()) {
      if (g.canInstall === true) { v.enabled = true; v.why = t('whyFull'); return v; }
      return blocked();
    }
    var sv = scopeView(), sc = scope(), run = runState(), sec = security();
    var chosenMod = sv.choice === 'full' ? null : modById(sv.choice);
    if (run === 'running') { v.label = t('installing'); v.why = t('whyRun', { mod: sv.chosenName, pct: pct(sc.run.pct || 0) }); return v; }
    if (run === 'done') { v.label = t('installed'); v.why = t('whyDone', { mod: sv.chosenName }); return v; }
    if (sv.missing.length) { v.why = t('whyDep', { mod: sv.chosenName, dep: joinList(sv.missing.map(function (id) { return modName(modById(id)); })) }); return v; }
    if (chosenMod && Array.isArray(chosenMod.activeConflicts) && chosenMod.activeConflicts.length) {
      v.why = t('whyConflict', { mod: sv.chosenName, conflict: joinList(chosenMod.activeConflicts) });
      return v;
    }
    if (run === 'refused' && sv.choice !== 'full') {
      var uns = sc.run && sc.run.unsigned && (!sc.run.unsigned.productId || sc.run.unsigned.productId === sv.choice) ? sc.run.unsigned : null;
      if (uns && app.acceptUnsigned === sv.choice) {
        // Confirmed: in live mode the plan is sent again with the opt-in and Install waits until it answers;
        // in preview mode, confirming enables Install directly to show the confirmed state.
        if (app.mode !== 'live' && g.canInstall === true) v.enabled = true;
        v.why = t('unsignedConfirmedSummary', { mod: sv.chosenName, ver: uns.version, n: sv.untouched });
        return v;
      }
      if (uns) {
        v.why = t('unsignedWhyBlocked', { mod: sv.chosenName, ver: uns.version });
        return v;
      }
      // A refused solo run always keeps Install disabled, also when its unsigned plan is for another module.
      v.why = t('whySoloRefused', { msg: (sc.run && (sc.run.message || sc.run.code)) || t('refusedAny') });
      return v;
    }
    if (sec && sec.refused) { v.why = t('whyBound'); return v; }
    if (sv.choice !== 'full' && sc.fromSolo) {
      var da = app.state && app.state.deviceActivation;
      if (da && da.valid !== true) { v.why = t('whyActivation'); return v; }
      var unsOk = sc.run && sc.run.unsigned && sc.run.unsigned.accepted ? sc.run.unsigned : null;
      if (unsOk && app.acceptUnsigned !== sv.choice) {
        // The plan was accepted for unsigned build output, but the operator took the opt-in back.
        v.why = t('unsignedWhyBlocked', { mod: sv.chosenName, ver: unsOk.version });
        return v;
      }
      v.enabled = true;
      v.why = unsOk ? t('unsignedConfirmedSummary', { mod: sv.chosenName, ver: unsOk.version, n: sv.untouched })
        : t('whySolo', { mods: joinList(sv.names), n: sv.untouched });
      return v;
    }
    if (g.canInstall !== true) return blocked();
    v.enabled = true;
    v.why = sv.choice === 'full' ? t('whyFull') : t('whySolo', { mods: joinList(sv.names), n: sv.untouched });
    return v;
  }

  // The footer keeps one shape: reason, a link to the blocking stage (shown only when a stage
  // blocks Install), and Install. The link is a secondary link; Install stays the one primary.
  // The open screen carries its own primary action (Admin setup with its address): then Install
  // stays usable but is drawn as a plain button, so the screen keeps one primary.
  function screenHasPrimary() {
    var sel = stages()[app.selected];
    var url = app.state && app.state.adminSetupUrl;
    return !!(sel && (sel.id === 'admin' || sel.id === 'admin-setup') && has(url) && /^https?:\/\//i.test(url));
  }
  function renderFooter() {
    var btn = $('hs-install'), why = $('hs-install-why'), go = $('hs-install-go');
    var v = installView();
    btn.disabled = !v.enabled;
    btn.classList.toggle('hs-btn--primary', v.enabled && !screenHasPrimary());
    btn.textContent = v.label;
    why.textContent = app.previewFor === '/api/install' ? t('previewOnly') : v.why;
    // Device activation blocks: the link leads to the Device activation card (on Access & context).
    var actGo = !!(v.gate && v.gate.kind === 'activation');
    var showGo = actGo || !!(v.gate && v.gate.index !== app.selected);
    go.hidden = !showGo;
    go.setAttribute('href', actGo ? '#' + v.gate.target : '#hs-main');
    if (actGo) go.setAttribute('data-go-target', v.gate.target); else go.removeAttribute('data-go-target');
    if (showGo) { go.setAttribute('data-stage-go', String(v.gate.index)); go.textContent = t('goTo', { name: actGo ? t('actH') : stageName(v.gate.stage) }); }
    else go.removeAttribute('data-stage-go');
  }

  function setBanner(b) { app.banner = b; }

  // A program answer the page cannot apply. "Check again" reads the state once more (with its
  // percentage in the banner); the code, when the program sends one, follows the words.
  // A refused change names the change and the card where it is made again, with a link to that
  // card when it is on the open screen. A blocking banner (no answer, missing key) has no Dismiss:
  // it ends only when Check again reads the state, so Install follows its severity.
  function renderBanner() {
    var slot = $('hs-banner');
    var b = app.banner;
    if (!b) { slot.innerHTML = ''; return; }
    var title = b.title, text = b.text, go = '';
    if (b.path) {
      var c = describeChange(b.path, b.body);
      title = c ? t('refusedChange', { change: c.change, card: c.card }) : t('refusedAny');
      text = t('refusedChangeText');
      if (c && c.target && document.getElementById(c.target)) go = '<a class="hs-install__go" href="#' + c.target + '" data-od-id="refusal-go">' + esc(t('goTo', { name: c.card })) + '</a>';
    }
    var icon = b.tone === 'refused' ? ICON.refused : b.tone === 'unknown' ? ICON.unknown : ICON.info;
    var codeText = b.code ? (STR.en['code_' + b.code] ? t('code_' + b.code) : b.code) : '';
    slot.innerHTML = '<div class="hs-banner" data-tone="' + b.tone + '" data-od-id="refusal-banner">' + icon +
      '<div class="hs-banner__body"><strong>' + esc(title) + '</strong>' +
      (text ? '<span>' + esc(text) + '</span>' : '') +
      (codeText ? '<span>' + esc(codeText) + '</span>' : '') + go +
      (b.reconnect ? '<div class="hs-slot" data-od-id="banner-reconnect"><div data-on="false">' + meterHtml('hs-reconnect', t('connAria'), 0, t('connLoading')) + '</div>' +
        '<div class="hs-row-actions" data-on="true"><button type="button" class="hs-btn" data-action="reconnect" data-od-id="banner-check-again">' + esc(t('recheck')) + '</button></div></div>' : '') +
      '</div>' +
      (b.blocks ? '' : '<button type="button" class="hs-banner__close" data-action="dismiss">' + esc(t('dismiss')) + '</button>') + '</div>';
  }

  // Check again after the program stopped answering: one read with its percentage, in place.
  function reconnect(btn) {
    var slot = btn.closest('.hs-slot');
    var meter = slot.firstElementChild, row = slot.lastElementChild;
    btn.disabled = true;
    slot.setAttribute('aria-busy', 'true');
    meter.setAttribute('data-on', 'true'); row.setAttribute('data-on', 'false');
    attempt(800, function (p) { setMeter(meter, p); }, function (r) {
      slot.removeAttribute('aria-busy');
      if (r && r.ok && looksLikeState(r.json) && app.mode === 'live') {
        // The state was read: the blocking banner is resolved and Install follows the gates again.
        app.lost = false; app.banner = null; apply(r.json, true); render(true); return;
      }
      meter.setAttribute('data-on', 'false'); row.setAttribute('data-on', 'true');
      btn.disabled = false;
      var line = slot.closest('.hs-banner__body').querySelector('span');
      if (line) line.textContent = app.mode === 'live' ? t('lostText') : t('previewOnly');
    });
  }

  function renderStepper() {
    var list = stages();
    var html = list.map(function (s, i) {
      var tone = stageTone(s, i);
      var steps = stageSteps(s);
      var cur = i === app.selected;
      var mark = tone === 'passed' ? ICON.check : tone === 'refused' ? ICON.cross : tone === 'unknown' ? ICON.query : String(s.order || i + 1);
      // Before the plan has run, every stage reads "Not evaluated", Access & context included.
      var toneText = planIdle() ? t('notEvaluated') : i === 0 ? t('interviewSum') : !steps.length ? t('notEvaluated') : LABEL_KEY[tone] ? label(tone) : t('stNotrun');
      var name = stageName(s);
      return '<li class="hs-stage" data-tone="' + tone + '">' +
        '<button type="button" class="hs-stage__btn" data-stage="' + i + '"' + (cur ? ' aria-current="step"' : '') +
        ' aria-label="' + esc(t('stageAria', { n: s.order || i + 1, name: name, state: toneText })) + '" data-od-id="stage-' + esc(s.id || i) + '">' +
        '<span class="hs-stage__mark" aria-hidden="true">' + mark + '</span>' +
        '<span class="hs-stage__text" aria-hidden="true"><span class="hs-stage__name">' + esc(name) + '</span>' +
        '<span class="hs-stage__sum">' + esc(toneText) + '</span></span></button></li>';
    }).join('');
    var sel = list[app.selected];
    $('hs-stepper').innerHTML = html;
    var cur = document.querySelector('.hs-rail__current');
    if (!cur) { cur = document.createElement('p'); cur.className = 'hs-rail__current'; cur.setAttribute('aria-hidden', 'true'); $('hs-stepper').parentNode.appendChild(cur); }
    cur.textContent = sel ? t('stageOf', { n: sel.order || app.selected + 1, total: list.length, name: stageName(sel) }) : '';
  }

  /* ---------------- render: screens ---------------- */
  function head(stage, lead) {
    return '<div class="hs-panel-head">' +
      '<h1 class="hs-h1" data-od-id="stage-title">' + esc(stageName(stage)) + '</h1>' + (lead ? '<p class="hs-lead">' + esc(lead) + '</p>' : '') + '</div>';
  }

  function stepsHtml(stage) {
    var steps = stageSteps(stage);
    if (!steps.length) {
      if (planIdle() || !allSteps().length) return emptyHtml();
      return '<p class="hs-card__sub">' + esc(t('noStepsHere')) + '</p>';
    }
    var first = firstNotPassed();
    var firstStep = first ? first.step : null;
    return '<ol class="hs-steps" data-od-id="step-list">' + steps.map(function (p) {
      var k = stateKey(p.state);
      var isFirst = p === firstStep;
      var flag = isFirst ? '<span class="hs-step__flag">' + iconCls(ICON.flag) +
        esc(k === 'unknown' ? t('firstNotPassed') : t('firstRefusing')) + '</span>' : '';
      return '<li class="hs-step" data-state="' + k + '"' + (isFirst ? ' data-first="true"' : '') + ' data-od-id="step-' + esc(String(p.step).toLowerCase().replace(/[^a-z0-9]+/g, '-')) + '">' +
        '<span class="hs-step__n">' + esc(p.order != null ? String(p.order).padStart(2, '0') : '') + '</span>' +
        '<div class="hs-step__body">' + flag + '<span class="hs-step__name">' + esc(stepName(p)) + '</span>' + stepDetail(p, k) + '</div>' +
        badge(p.state) + '</li>';
    }).join('') + '</ol>';
  }

  // A step's code adds nothing when the badge already says it (setup_step_not_run beside "Not run"),
  // so it is not shown. A known code reads as operator words; an unknown code stays verbatim after "Code:".
  function stepDetail(p, k) {
    if (!has(p.code)) return '';
    if (/^setup_step_not_run$/.test(p.code) && k === 'notrun') return '';
    if (STR.en['code_' + p.code]) return '<span class="hs-card__sub">' + esc(t('code_' + p.code)) + '</span>';
    return '<span class="hs-card__sub">' + esc(t('code')) + ' ' + chip(p.code) + '</span>';
  }

  function emptyHtml() {
    return '<div class="hs-empty" data-od-id="empty-state"><span class="hs-empty__glyph">' + ICON.clock + '</span>' +
      '<h2 class="hs-h2">' + esc(t('emptyTitle')) + '</h2><p>' + esc(t('emptyText')) + '</p></div>';
  }

  function planCard(stage) {
    var p = (app.state && app.state.plan) || {};
    // The code is shown only on the stage whose step carries it, and only when the step row does
    // not already say it in operator words (a known code such as setup_singleton_conflict).
    var stageHasCode = has(p.code) && !STR.en['code_' + p.code] && stageSteps(stage).some(function (s) { return s.code === p.code; });
    var rows = [['kvPlan', p.state, false], ['kvOutcome', p.outcome, false], ['kvCode', stageHasCode ? p.code : null, true], ['kvError', p.errorCode, true]];
    var cells = rows.filter(function (r) { return has(r[1]); }).map(function (r) {
      return '<div><dt>' + esc(t(r[0])) + '</dt><dd>' + (r[2] ? chip(r[1]) : esc(planWord(r[1]))) + '</dd></div>';
    }).join('');
    if (p.executorDisabled) cells += '<div><dt>' + esc(t('kvExecutor')) + '</dt><dd>' + esc(t('executorOff')) + '</dd></div>';
    return cells ? '<dl class="hs-kv" data-od-id="plan-summary">' + cells + '</dl>' : '';
  }

  function stageScreen(stage, idx) {
    var order = stage.order || idx + 1;
    var out = head(stage, t('lead' + order));
    if (order === 2) out += prereqCard();
    out += '<section class="hs-card" aria-labelledby="hs-steps-h" data-od-id="steps-card"><div class="hs-card__head"><h2 class="hs-h2" id="hs-steps-h">' + esc(t('checks')) + '</h2>' +
      '<span class="hs-card__sub">' + esc(stageSummary(stage)) + '</span></div>' + stepsHtml(stage) + planCard(stage) + '</section>';
    if (order === 6 && pendingWork()) out += pendingHtml();
    if (order === 7) out += adminHtml();
    return out;
  }

  function stageSummary(stage) {
    var steps = stageSteps(stage);
    if (!steps.length) return '';
    var passed = steps.filter(function (p) { return stateKey(p.state) === 'passed'; }).length;
    return t('passedOf', { a: passed, b: steps.length });
  }

  function prereqCard() {
    var pr = (app.state && app.state.prerequisites) || {};
    var obs = pr.observed;
    var cells = '';
    if (obs && typeof obs === 'object') {
      Object.keys(obs).forEach(function (k) {
        var v = obs[k];
        var name = STR.en['obs_' + k] ? t('obs_' + k) : k;
        // Reported values the page knows (linux, x64 …) read in the reader's language; others as reported.
        var word = typeof v === 'string' && STR.en['obsv_' + v.toLowerCase()] ? t('obsv_' + v.toLowerCase()) : v;
        cells += '<div><dt>' + esc(name) + '</dt><dd>' + (v === null || v === undefined ? esc(t('notObserved')) : esc(typeof v === 'object' ? JSON.stringify(v) : word)) + '</dd></div>';
      });
    }
    // While the program checks the host: its own count of host checks done, with a percentage.
    var busy = '';
    if (pr.isBusy) {
      var bp = typeof pr.checksDone === 'number' && pr.checksTotal > 0 ? Math.round(pr.checksDone / pr.checksTotal * 100) : 0;
      // The phase names what this percentage measures (host checks), so it never reads as the
      // footer's share of setup steps.
      var bPhase = typeof pr.checksDone === 'number' && pr.checksTotal > 0 ? t('hostChecksOf', { a: pr.checksDone, b: pr.checksTotal }) : t('checkingHost');
      busy = '<div class="hs-slot" aria-busy="true">' + meterHtml('hs-host-check', t('checkAria'), bp, bPhase) + '</div>';
    }
    return '<section class="hs-card" aria-labelledby="hs-obs-h" data-od-id="prereq-observed"><div class="hs-card__head"><h2 class="hs-h2" id="hs-obs-h">' + esc(t('observedH')) + '</h2>' +
      (has(pr.state) ? badge(pr.state) : '') + '</div>' + busy +
      (cells ? '<dl class="hs-kv">' + cells + '</dl>' : '<p class="hs-card__sub">' + esc(t('nothingObserved')) + '</p>') +
      (has(pr.errorCode) ? '<p class="hs-statusline">' + esc(t('errorWord')) + ' ' + chip(pr.errorCode) + '</p>' : '') + '</section>';
  }

  // Services stage while the plan works: the share of setup steps done, with the step in progress.
  function pendingHtml() {
    var p = (app.state && app.state.plan) || {};
    var running = allSteps().filter(function (x) { return stateKey(x.step.state) === 'running'; })[0];
    var c = planCount();
    var phase = t('pendingPhase', { step: running ? stepName(running.step) : t('stRunning'), a: c.done, b: c.total });
    return '<section class="hs-card" aria-busy="true" data-od-id="pending-work">' +
      '<p class="hs-statusline">' + iconCls(ICON.clock) + '<span>' + esc(t('pendingLine')) + '</span></p>' +
      '<div class="hs-slot">' + meterHtml('hs-pending', t('pendingAria'), planPct(), phase) + '</div></section>';
  }

  function copyTextFallback(text) {
    if (!has(text)) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
      return;
    }
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.setAttribute('aria-hidden', 'true');
      ta.className = 'hs-sr';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) { /* ignore */ }
  }

  function adminHtml() {
    var url = app.state && app.state.adminSetupUrl;
    var creds = app.state && app.state.adminCredentials;
    if (has(url) && /^https?:\/\//i.test(url)) {
      var credBlock = '';
      if (creds && has(creds.username)) {
        var passShown = !!app.adminPassShown;
        credBlock = '<div class="hs-card__section" data-od-id="admin-credentials-card">' +
          '<div class="hs-card__head"><h3 class="hs-h2">' + esc(t('credH')) + '</h3></div>' +
          '<p class="hs-hint">' + esc(t('credOwner')) + '</p>' +
          '<dl class="hs-kv hs-kv--rows hs-kv--cred">' +
          (has(creds.userManagerUrl) ? '<div><dt>' + esc(t('credUmLabel')) + '</dt><dd><code class="hs-code hs-code--wrap">' + esc(creds.userManagerUrl) + '</code></dd></div>' : '') +
          '<div><dt>' + esc(t('credUserLabel')) + '</dt><dd class="hs-cred-val"><code class="hs-code" data-od-id="admin-username">' + esc(creds.username) + '</code>' +
          '<button type="button" class="hs-btn" data-action="copy-admin-user" data-od-id="admin-copy-user">' + esc(t('credCopy')) + '</button></dd></div>' +
          (has(creds.password)
            ? '<div><dt>' + esc(t('credPassLabel')) + '</dt><dd class="hs-cred-val"><code class="hs-code" data-od-id="admin-password" data-masked="' + (!passShown) + '">' + esc(passShown ? creds.password : t('credMask')) + '</code>' +
              '<button type="button" class="hs-btn" data-action="toggle-admin-pass" aria-pressed="' + passShown + '" data-od-id="admin-reveal-pass">' + esc(passShown ? t('credHide') : t('credReveal')) + '</button>' +
              '<button type="button" class="hs-btn" data-action="copy-admin-pass" data-od-id="admin-copy-pass">' + esc(t('credCopy')) + '</button></dd></div>'
            : '') +
          (has(creds.credentialsFilePath)
            ? '<div><dt>' + esc(t('credSavedLabel')) + '</dt><dd><code class="hs-code hs-code--wrap" data-od-id="admin-saved-path">' + esc(creds.credentialsFilePath) + '</code></dd></div>'
            : '') +
          '</dl></div>';
      }
      return '<section class="hs-card" aria-labelledby="hs-ready-h" data-od-id="admin-ready-card">' +
        '<div class="hs-card__head"><h2 class="hs-h2" id="hs-ready-h">' + esc(t('adminOpenH')) + '</h2></div>' +
        '<p class="hs-card__sub">' + esc(t('adminOpenLead')) + '</p>' +
        '<a class="hs-ready__url" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" data-od-id="admin-setup-link">' + esc(url) + '</a>' +
        credBlock +
        '<div class="hs-row-actions"><a class="hs-btn hs-btn--primary" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" data-od-id="admin-setup-open">' + esc(t('adminOpenBtn')) + ' ' + iconCls(ICON.link) + '</a></div></section>';
    }
    return '<section class="hs-card" data-od-id="admin-not-ready"><div class="hs-empty"><span class="hs-empty__glyph">' + ICON.link + '</span>' +
      '<h2 class="hs-h2">' + esc(t('adminWaitH')) + '</h2><p>' + esc(t('adminWaitText')) + '</p></div></section>';
  }

  function activationErrorText(errCode) {
    if (errCode === 'activation_refused') return t('actErrRefused');
    return t('actErrGeneric');
  }

  function deviceActivationCard() {
    var da = (app.state && app.state.deviceActivation) || null;
    if (!da) return '';
    var hash = has(da.deviceHash) ? da.deviceHash : '';
    var sealLink = has(da.sealLink) && /^https?:\/\//i.test(da.sealLink) ? da.sealLink : '';
    var valid = da.valid === true;
    var mode = has(da.mode) ? da.mode : '';
    var reason = has(da.reason) ? da.reason : 'missing';
    var days = typeof da.daysRemaining === 'number' ? da.daysRemaining : null;
    var expires = has(da.expiresUtc) ? da.expiresUtc : '';
    var hwChanged = da.hardwareChanged === true;

    var statusText, badgeTone, badgeIcon, badgeLabel;
    if (valid && mode === 'permanent') {
      statusText = t('actStatusPermanent');
      badgeTone = 'passed'; badgeIcon = ICON.passed; badgeLabel = t('actBadgePermanent');
    } else if (valid && mode === 'temporary') {
      statusText = days != null
        ? (expires ? t('actStatusTemporaryDaysUntil', { days: days, expires: expires }) : t('actStatusTemporaryDays', { days: days }))
        : t('actStatusTemporary');
      badgeTone = 'passed'; badgeIcon = ICON.passed; badgeLabel = t('actBadgeTemporary');
    } else if (valid) {
      statusText = t('actStatusPermanent');
      badgeTone = 'passed'; badgeIcon = ICON.passed; badgeLabel = t('actBadgeActive');
    } else if (reason === 'hardware_mismatch' || hwChanged) {
      statusText = t('actStatusHwMismatch');
      badgeTone = 'refused'; badgeIcon = ICON.refused; badgeLabel = t('actBadgeHwMismatch');
    } else if (reason === 'expired') {
      statusText = t('actStatusExpired');
      badgeTone = 'refused'; badgeIcon = ICON.refused; badgeLabel = t('actBadgeExpired');
    } else {
      statusText = t('actStatusMissing');
      badgeTone = 'notrun'; badgeIcon = ICON.notrun; badgeLabel = t('actBadgeMissing');
    }

    var statusTone = badgeTone === 'refused' ? ' data-tone="refused"' : '';
    var statusIcon = badgeTone === 'refused' ? iconCls(ICON.refused) : (badgeTone === 'passed' ? iconCls(ICON.passed) : iconCls(ICON.info));
    var sealDd = sealLink
      ? '<a class="hs-link" href="' + esc(sealLink) + '" target="_blank" rel="noopener noreferrer" data-od-id="device-seal-link">' + esc(t('actSealOpen')) + ' ' + iconCls(ICON.link) + '</a>'
      : '<span class="hs-hint" data-od-id="device-seal-unconfigured">' + esc(t('actSealUnconfigured')) + '</span>';

    return '<section class="hs-card" id="hs-sec-activation" aria-labelledby="hs-act-h" data-od-id="device-activation">' +
      '<div class="hs-card__head hs-card__head--badge"><h2 class="hs-h2" id="hs-act-h">' + esc(t('actH')) + '</h2>' +
      '<span class="hs-badge" data-state="' + badgeTone + '" data-od-id="activation-badge">' + badgeIcon + '<span>' + esc(badgeLabel) + '</span></span></div>' +
      '<p class="hs-statusline"' + statusTone + ' role="status" aria-live="polite" data-od-id="activation-status">' + statusIcon +
      '<span>' + esc(statusText) + '</span></p>' +
      '<dl class="hs-kv">' +
      '<div><dt>' + esc(t('actHashLabel')) + '</dt><dd><code class="hs-code hs-code--wrap" data-od-id="device-hash">' + esc(hash || t('actHashCalc')) + '</code></dd></div>' +
      '<div><dt>' + esc(t('actSealLabel')) + '</dt><dd>' + sealDd + '</dd></div>' +
      '</dl>' +
      '<div class="hs-field"><label class="hs-label" for="hs-activation-secret">' + esc(t('actSecretLabel')) + '</label>' +
      '<span class="hs-hint" id="hs-act-hint">' + esc(t('actSecretHint')) + '</span>' +
      '<textarea class="hs-textarea" id="hs-activation-secret" aria-describedby="hs-act-hint" spellcheck="false" placeholder="' + esc(t('actSecretPh')) + '" data-od-id="activation-secret-input">' + esc(app.activationSecret) + '</textarea></div>' +
      (has(app.activationError) ? '<p class="hs-statusline" data-tone="refused" role="alert" data-od-id="activation-error">' + iconCls(ICON.refused) + '<span>' + esc(activationErrorText(app.activationError)) + '</span></p>' : '') +
      '<div class="hs-row-actions">' +
      '<button type="button" class="hs-btn" data-action="apply-secret" data-od-id="activation-apply"' + (app.mode === 'preview' ? ' disabled' : '') + '>' + esc(t('actApply')) + '</button>' +
      (sealLink ? '<a class="hs-btn" href="' + esc(sealLink) + '" target="_blank" rel="noopener noreferrer" data-od-id="activation-open-seal">' + esc(t('actGetTemp')) + ' ' + iconCls(ICON.link) + '</a>' : '') +
      '</div></section>';
  }

  function firstTenantCard() {
    var ft = (app.state && app.state.firstTenant) || null;
    if (!ft) return '';
    var badgeHtml = ft.configured
      ? '<span class="hs-badge" data-state="passed" data-od-id="first-tenant-badge">' + ICON.passed + '<span>' + esc(t('ftBadgeConfigured')) + '</span></span>'
      : '<span class="hs-badge" data-state="notrun" data-od-id="first-tenant-badge">' + ICON.notrun + '<span>' + esc(t('ftBadgePending')) + '</span></span>';
    return '<section class="hs-card" id="hs-sec-tenant" aria-labelledby="hs-ft-h" data-od-id="first-tenant">' +
      '<div class="hs-card__head hs-card__head--badge"><h2 class="hs-h2" id="hs-ft-h">' + esc(t('ftH')) + '</h2>' + badgeHtml + '</div>' +
      '<p class="hs-hint">' + esc(t('ftHint')) + '</p>' +
      '<div class="hs-fields" data-od-id="first-tenant-fields">' +
      '<div class="hs-field"><label class="hs-label" for="hs-ft-name">' + esc(t('ftNameLabel')) + '</label><input class="hs-input" id="hs-ft-name" type="text" value="' + esc(ft.tenantName || '') + '" placeholder="' + esc(t('ftNamePh')) + '" /></div>' +
      '<div class="hs-field"><label class="hs-label" for="hs-ft-slug">' + esc(t('ftSlugLabel')) + '</label><input class="hs-input hs-input--mono" id="hs-ft-slug" type="text" value="' + esc(ft.tenantSlug || '') + '" placeholder="' + esc(t('ftSlugPh')) + '" /></div>' +
      '<div class="hs-field"><label class="hs-label" for="hs-ft-company">' + esc(t('ftCompanyLabel')) + '</label><input class="hs-input" id="hs-ft-company" type="text" value="' + esc(ft.companyName || '') + '" placeholder="' + esc(t('ftCompanyPh')) + '" /></div>' +
      '<div class="hs-field"><label class="hs-label" for="hs-ft-email">' + esc(t('ftEmailLabel')) + '</label><input class="hs-input" id="hs-ft-email" type="email" value="' + esc(ft.contactEmail || '') + '" placeholder="' + esc(t('ftEmailPh')) + '" /></div>' +
      '<div class="hs-field"><label class="hs-label" for="hs-ft-country">' + esc(t('ftCountryLabel')) + '</label><input class="hs-input" id="hs-ft-country" type="text" value="' + esc(ft.country || '') + '" placeholder="' + esc(t('ftCountryPh')) + '" /></div>' +
      '<div class="hs-field"><label class="hs-label" for="hs-ft-notes">' + esc(t('ftNotesLabel')) + '</label><input class="hs-input" id="hs-ft-notes" type="text" value="' + esc(ft.notes || '') + '" placeholder="' + esc(t('ftNotesPh')) + '" /></div>' +
      '</div>' +
      '<div class="hs-row-actions">' +
      '<button type="button" class="hs-btn" data-action="save-first-tenant" data-od-id="first-tenant-save"' + (app.mode === 'preview' ? ' disabled' : '') + '>' + esc(t('ftSave')) + '</button>' +
      '</div></section>';
  }

  function deploymentModeCard() {
    var dep = (app.state && app.state.deployment) || null;
    if (!dep) return '';
    var mode = dep.suiteMode === 'native' ? 'native' : 'docker';
    var rs = dep.releaseServer || {};
    var kind = rs.kind === 'offline' ? 'offline' : 'dmz-svn';
    var dmzUrl = rs.url || 'https://svn.openmind-tech.com/svn/hb-delivery';
    var g = (app.state && app.state.gates) || {};
    var offNote = kind === 'offline'
      ? (rs.offlineFolderValid
          ? '<p class="hs-statusline" role="status" aria-live="polite" data-od-id="offline-folder-status">' + iconCls(ICON.passed) + '<span>' + esc(t('depOffValid', { n: rs.offlineFilesCount || 0 })) + '</span></p>'
          : '<p class="hs-statusline" data-tone="refused" role="alert" data-od-id="offline-folder-status">' + iconCls(ICON.refused) + '<span>' + esc(t('depOffMissing')) + '</span></p>')
      : '';
    // Design-system segmented control (.hs-seg): a fieldset whose legend is the visible group label,
    // so each radio group has an accessible name tied to the text the reader sees.
    function segGroup(name, labelKey, value, opts) {
      return '<fieldset class="hs-field hs-seg-field" data-od-id="' + name + '-group"><legend class="hs-label">' + esc(t(labelKey)) + '</legend>' +
        '<div class="hs-seg hs-seg--wrap">' +
        opts.map(function (o) {
          return '<label class="hs-seg__opt"><input type="radio" name="' + name + '" value="' + o[0] + '"' + (value === o[0] ? ' checked' : '') + '><span>' + esc(t(o[1])) + '</span></label>';
        }).join('') + '</div></fieldset>';
    }

    return '<section class="hs-card" id="hs-sec-deployment" aria-labelledby="hs-dep-h" data-od-id="deployment-mode">' +
      '<div class="hs-card__head hs-card__head--badge"><h2 class="hs-h2" id="hs-dep-h">' + esc(t('depH')) + '</h2>' +
      '<span class="hs-badge" data-state="notrun" data-od-id="deployment-source-badge">' + ICON.info + '<span>' + esc(kind === 'offline' ? t('depBadgeOffline') : t('depBadgeOnline')) + '</span></span></div>' +
      '<dl class="hs-kv">' +
      '<div><dt>' + esc(t('depDmzLabel')) + '</dt><dd><code class="hs-code hs-code--wrap" data-od-id="deployment-dmz-url">' + esc(dmzUrl) + '</code></dd></div>' +
      '<div><dt>' + esc(t('depLegacyLabel')) + '</dt><dd><span class="hs-tag">' + esc(t('depLegacyOnly')) + '</span></dd></div>' +
      '</dl>' +
      segGroup('hs-suite-mode', 'depModeLabel', mode, [['docker', 'depModeDocker'], ['native', 'depModeNative']]) +
      segGroup('hs-release-source', 'depSourceLabel', kind, [['dmz-svn', 'depSourceOnline'], ['offline', 'depSourceOffline']]) +
      (kind === 'offline'
        ? '<div class="hs-field"><label class="hs-label" for="hs-offline-folder">' + esc(t('depOffFolderLabel')) + '</label>' +
          '<div class="hs-row-actions">' +
          '<input class="hs-input hs-input--mono" id="hs-offline-folder" type="text" value="' + esc(rs.offlineFolder || '') + '" placeholder="' + esc(t('depOffFolderPh')) + '" />' +
          '<button type="button" class="hs-btn" data-action="save-offline-folder" data-od-id="offline-folder-verify"' + (app.mode === 'preview' ? ' disabled' : '') + '>' + esc(t('depOffVerify')) + '</button></div>' + offNote + '</div>'
        : '') +
      '<div class="hs-row-actions">' +
      '<button type="button" class="hs-btn" data-action="run-checks" data-od-id="deployment-run-checks"' + (app.mode === 'preview' ? ' disabled' : '') + '>' + esc(t('depRunChecks')) + '</button>' +
      (g.hostChecksSummary ? '<span class="hs-card__sub">' + esc(g.hostChecksSummary) + '</span>' : '') +
      '</div></section>';
  }

  function accessScreen(stage) {
    var iv = (app.state && app.state.interview) || {};
    var rows = Array.isArray(iv.rows) ? iv.rows : [];
    var busy = !!iv.isSubmitting || iv.submitted === true;
    var out = head(stage, t('leadAccess'));

    // Every section in page order; the live cards are listed only when the page shows them. A hidden
    // copy holding every possible link sits in the same grid cell (.hs-stack), so the row keeps one
    // height whether the live cards are present or not and nothing below it moves.
    var secLinks = [['interview', 'ivH'], ['legacy', 'lcH'], ['security', 'secH'], ['scope', 'scopeH'],
      ['activation', 'actH', 'deviceActivation'], ['tenant', 'ftH', 'firstTenant'], ['deployment', 'depH', 'deployment'], ['end', 'endLink']];
    var secShown = secLinks.filter(function (l) { return !l[2] || !!(app.state && app.state[l[2]]); });
    out += '<nav class="hs-sections" id="hs-sections" aria-label="' + esc(t('onPageAria')) + '" data-od-id="section-index"><div class="hs-stack">' +
      '<div class="hs-sections__row" data-on="true"><span class="hs-sections__label">' + esc(t('onPage')) + '</span>' +
      secShown.map(function (l) { return '<a href="#hs-sec-' + l[0] + '" data-od-id="section-link-' + l[0] + '">' + esc(t(l[1])) + '</a>'; }).join('') + '</div>' +
      '<div class="hs-sections__row" data-on="false" aria-hidden="true"><span class="hs-sections__label">' + esc(t('onPage')) + '</span>' +
      secLinks.map(function (l) { return '<a>' + esc(t(l[1])) + '</a>'; }).join('') + '</div></div></nav>';

    out += '<section class="hs-card" id="hs-sec-interview" aria-labelledby="hs-iv-h" data-od-id="interview">' +
      '<div class="hs-card__head"><h2 class="hs-h2" id="hs-iv-h">' + esc(t('ivH')) + '</h2><span class="hs-card__sub">' + esc(t('ivSub')) + '</span></div>' +
      '<div class="hs-field"><label class="hs-label" for="hs-readback">' + esc(t('readbackLabel')) + '</label>' +
      '<span class="hs-hint" id="hs-readback-hint">' + esc(t('readbackHint')) + '</span>' +
      '<textarea class="hs-textarea" id="hs-readback" aria-describedby="hs-readback-hint" spellcheck="false" data-od-id="readback-input"' + (busy ? ' disabled' : '') + '>' + esc(app.readbackText) + '</textarea></div>' +
      '<div class="hs-row-actions"><button type="button" class="hs-btn" data-action="load" data-od-id="readback-load"' + (busy ? ' disabled' : '') + '>' + esc(t('load')) + '</button>' +
      '</div>';

    // Keep the module rows + confirm block and the readback-refused alert in one grid stack so
    // an empty or refused readback never collapses the interview card and shifts sections below.
    var ivBody = '';
    if (rows.length) {
      ivBody = '<div class="hs-mods" role="list" aria-label="' + esc(t('modulesAria')) + '">' + rows.map(function (r) { return moduleRow(r, busy); }).join('') + '</div>' +
        '<label class="hs-confirm" data-od-id="interview-confirm"><input type="checkbox" id="hs-confirm"' + (iv.confirmed ? ' checked' : '') + (busy ? ' disabled' : '') + '>' +
        '<span>' + esc(t('confirm')) + '</span></label>';
      out += '<div class="hs-stack"><div data-on="true">' + ivBody + '</div></div>';
    } else {
      var defRows = sampleState().interview.rows;
      var sizerIv = '<div class="hs-mods">' + defRows.map(function (r) { return moduleRow(r, true); }).join('') + '</div>' +
        '<label class="hs-confirm"><input type="checkbox"><span>' + esc(t('confirm')) + '</span></label>';
      var ivCodeText = has(iv.refusalCode) ? (STR.en['code_' + iv.refusalCode] ? ' ' + t('code_' + iv.refusalCode) : '') : '';
      var refLine = has(iv.refusalCode)
        ? '<p class="hs-statusline" data-tone="refused" role="alert" data-od-id="interview-refused">' + iconCls(ICON.refused) + '<span>' + esc(t('ivRefused') + ivCodeText) + '</span></p>'
        : '';
      var ivPlaceholder = '<div class="hs-placeholder-wrap" data-on="true">' + refLine +
        '<div class="hs-empty hs-empty--fill" data-od-id="interview-empty-placeholder">' +
          '<span class="hs-empty__glyph" aria-hidden="true">' + ICON.clock + '</span>' +
          '<h3 class="hs-h2">' + esc(t('ivEmptyTitle')) + '</h3>' +
          '<p>' + esc(t('ivEmptyText')) + '</p>' +
        '</div></div>';
      out += '<div class="hs-stack">' + sizerCopy(sizerIv) + ivPlaceholder + '</div>';
    }

    var refChange = app.banner && app.banner.path ? describeChange(app.banner.path, app.banner.body) : null;
    var ivRefChange = refChange && refChange.target === 'hs-sec-interview' ? refChange : null;
    var refInlineSample = t('refusedInline', { change: t('chg_answer', { field: t('nativePath'), module: 'HB filesystem' }) });
    var line = /^\/api\/interview\//.test(app.previewFor || '') ? t('previewOnly')
      : (has(iv.refusalCode) && !rows.length) ? t('noReadback')
      : has(iv.statusKey) && STR.en[iv.statusKey] ? t(iv.statusKey) : has(iv.statusLine) ? iv.statusLine : t('noReadback');
    out += '<div class="hs-stack">' +
      '<p class="hs-statusline" data-on="false" aria-hidden="true">' + iconCls(ICON.info) + '<span>' + esc(t('statusReadback')) + '</span></p>' +
      '<p class="hs-statusline" data-on="false" aria-hidden="true">' + iconCls(ICON.refused) + '<span>' + esc(refInlineSample) + ' ' + esc(t('viewRefusal')) + '</span></p>' +
      (ivRefChange
        ? '<p class="hs-statusline" data-tone="refused" data-on="true" role="alert" data-od-id="interview-status">' + iconCls(ICON.refused) + '<span>' + esc(t('refusedInline', { change: ivRefChange.change })) + ' <a href="#hs-banner" data-od-id="interview-refusal-link">' + esc(t('viewRefusal')) + '</a></span></p>'
        : '<p class="hs-statusline" data-on="true" role="status" aria-live="polite" data-od-id="interview-status">' + iconCls(ICON.info) + '<span>' + esc(line) + '</span></p>') + '</div>';

    var why;
    if (iv.submitConfigured === false) why = t('whyNoServer');
    else if (iv.isSubmitting) why = t('submitting');
    else if (iv.submitted === true) why = t('whySubmitted');
    else if (!iv.canSubmit) why = t('whyAnswer');
    else why = t('whyReady');
    var canSubmit = iv.submitConfigured !== false && iv.canSubmit === true && !iv.isSubmitting;
    // One primary per screen: Submit is primary only while Install cannot act.
    var primary = canSubmit && !installView().enabled;
    // The meter, the submit reason, and the longest-reason sizer share one grid cell so
    // changing submit state or submitting never shifts sections below.
    var sp = typeof iv.submitDone === 'number' && iv.submitTotal > 0 ? Math.round(iv.submitDone / iv.submitTotal * 100) : 0;
    out += '<div class="hs-submit-bar">' +
      '<div class="hs-slot hs-submit-bar__slot"' + (iv.isSubmitting ? ' aria-busy="true"' : '') + ' data-od-id="interview-submit-slot">' +
        '<span class="hs-submit-bar__why" data-on="false" aria-hidden="true">' + esc(t('whyNoServer')) + '</span>' +
        '<span class="hs-submit-bar__why" id="hs-submit-why" data-on="' + (!iv.isSubmitting) + '">' + esc(why) + '</span>' +
        '<div data-on="' + (!!iv.isSubmitting) + '" data-od-id="interview-submit-progress">' + meterHtml('hs-submit-meter', t('submitAria'), sp, t('submitting')) + '</div>' +
      '</div>' +
      '<button type="button" class="hs-btn' + (primary ? ' hs-btn--primary' : '') + '" data-action="submit" aria-describedby="hs-submit-why" data-od-id="interview-submit"' + (canSubmit ? '' : ' disabled') + '>' +
      esc(iv.isSubmitting ? t('submitting') : t('submit')) + '</button></div>';

    if (has(iv.submitStatus) || has(iv.submitReceiptId)) {
      out += '<div role="status" aria-live="polite" data-od-id="submit-result"><dl class="hs-kv">' +
        (has(iv.submitStatus) ? '<div><dt>' + esc(t('submitStatus')) + '</dt><dd>' + chip(iv.submitStatus) + '</dd></div>' : '') +
        (has(iv.submitReceiptId) ? '<div><dt>' + esc(t('receipt')) + '</dt><dd>' + chip(iv.submitReceiptId) + '</dd></div>' : '') + '</dl></div>';
    }
    out += '</section>';
    out += legacyCard();
    out += securityCard();
    out += scopeCard();
    // The last section of the page. The live cards (operator inputs), when the setup program reports
    // them, come first; the one end block, Next stages / Back to top, always closes the page. The top
    // edge of this section and of every section above it is the same in every scene; only this last
    // section grows, and its end block moves down with the cards inside it.
    var liveCards = deviceActivationCard() + firstTenantCard() + deploymentModeCard();
    out += '<div class="hs-pagefinal" id="hs-sec-final" data-od-id="page-final">' +
      (liveCards ? '<div class="hs-pagefinal__live" data-od-id="live-cards">' + liveCards + '</div>' : '') +
      pageEnd() + '</div>';
    return out;
  }

  /* ---------------- install scope (AC15) ---------------- */
  function scopeBodyHtml(sc, sv, run) {
    var locked = run === 'running' || run === 'done';
    var dis = locked ? ' disabled' : '';

    var chosenMod = sv.choice === 'full' ? null : modById(sv.choice);
    var hasConflict = !!(chosenMod && Array.isArray(chosenMod.activeConflicts) && chosenMod.activeConflicts.length);
    var uns = !hasConflict && sv.missing.length === 0 && (run === 'refused' || run === 'idle') && sv.choice !== 'full' && sc.run && sc.run.unsigned
      && (!sc.run.unsigned.productId || sc.run.unsigned.productId === sv.choice) ? sc.run.unsigned : null;
    var unsChecked = !!uns && app.acceptUnsigned === sv.choice;

    function tag(m) {
      var inPlan = sv.ids.indexOf(m.id) >= 0;
      if (m.base) return run === 'done' ? ['passed', 'tagInstalled'] : ['plan', sv.choice === 'full' ? 'tagInstalls' : 'tagDep'];
      if (!inPlan) return ['', 'tagUntouched'];
      if (m.missing) return ['refused', 'tagMissing'];
      if (uns && m.id === sv.choice && !unsChecked) return ['refused', 'unsignedTag'];
      if (run === 'done') return ['passed', 'tagInstalled'];
      return ['plan', sv.choice === 'full' || m.id === sv.choice ? 'tagInstalls' : 'tagDep'];
    }
    function tagHtml(pair) { return '<span class="hs-tag' + (pair[0] ? ' hs-tag--' + pair[0] : '') + '">' + esc(t(pair[1])) + '</span>'; }
    function needsText(m) {
      if (m.missing && sv.ids.indexOf(m.id) >= 0) return t('missingNeeds');
      if (uns && m.id === sv.choice) return t('unsignedNeeds');
      if (m.base) return t('withEvery');
      var n = (m.needs || []).map(function (id) { var d = sc.modules.filter(function (x) { return x.id === id; })[0]; return d ? modName(d) : id; });
      var baseText = n.length ? t('needsList', { list: joinList(n) }) : t('needsRuntime');
      if (Array.isArray(m.conflictsWith) && m.conflictsWith.length) {
        var cNames = m.conflictsWith.map(function (id) { var d = sc.modules.filter(function (x) { return x.id === id; })[0]; return d ? modName(d) : id; });
        return baseText + ' ' + t('conflictsNote', { list: joinList(cNames) });
      }
      return baseText;
    }
    function row(value, name, needs, tagPair, isBase) {
      var id = 'hs-scope-' + value;
      var control = isBase ? '<span class="hs-scope__none" aria-hidden="true"></span>'
        : '<input type="radio" name="hs-scope" id="' + id + '" value="' + esc(value) + '"' + (sv.choice === value ? ' checked' : '') + dis + ' data-od-id="scope-option-' + esc(value) + '">';
      return '<li class="hs-scope__row"><' + (isBase ? 'div' : 'label') + ' class="hs-scope__item"' + (isBase || locked ? ' data-disabled="true"' : '') + (isBase ? '' : ' for="' + id + '"') + '>' + control +
        '<span class="hs-scope__id"><span class="hs-scope__name">' + esc(name) + '</span><span class="hs-scope__needs">' + esc(needs) + '</span></span>' +
        '<span class="hs-scope__plan">' + tagHtml(tagPair) + '</span></' + (isBase ? 'div' : 'label') + '></li>';
    }

    var full = '<li class="hs-scope__row"><label class="hs-scope__item"' + (locked ? ' data-disabled="true"' : '') + ' for="hs-scope-full">' +
      '<input type="radio" name="hs-scope" id="hs-scope-full" value="full"' + (sv.choice === 'full' ? ' checked' : '') + dis + ' data-od-id="scope-option-full">' +
      '<span class="hs-scope__id"><span class="hs-scope__name">' + esc(t('scopeFull')) + '</span><span class="hs-scope__needs">' + esc(t('scopeFullNeeds')) + '</span></span>' +
      '<span class="hs-scope__plan">' + tagHtml(sv.choice === 'full' ? [run === 'done' ? 'passed' : 'plan', run === 'done' ? 'tagInstalled' : 'tagInstalls'] : ['', 'tagNotChosen']) + '</span></label></li>';

    var out = '<fieldset class="hs-scope"><legend class="hs-sr">' + esc(t('scopeAria')) + '</legend><ul class="hs-scope__list" data-od-id="scope-list">' + full +
      sc.modules.map(function (m) { return row(m.id, modName(m), needsText(m), tag(m), !!m.base); }).join('') + '</ul></fieldset>';

    // One grid cell: summary line, progress meter, refusal row, and unsigned opt-in row. Only one is visible.
    var refused = (sv.missing.length > 0 && run === 'idle') || (run === 'refused' && sv.choice !== 'full') || hasConflict;
    if (uns) refused = false;
    var refusedText = hasConflict
      ? t('whyConflict', { mod: sv.chosenName, conflict: joinList(chosenMod.activeConflicts) })
      : (run === 'refused' && sc.run && (sc.run.message || sc.run.code))
        ? (sc.run.message || sc.run.code)
        : null;
    var showRun = run === 'running';
    var summary;
    if (run === 'done') summary = t('soloDoneLine', { mod: sv.chosenName, n: sv.untouched });
    else if (sv.choice === 'full') summary = t('scopeSumFull', { n: sv.ids.length });
    else summary = t('scopeSumSolo', { mods: joinList(sv.names), n: sv.untouched });
    var p = Math.max(0, Math.min(100, Math.round((sc.run && sc.run.pct) || 0)));
    var phaseRaw = sc.run && sc.run.phase;
    var phase = has(phaseRaw) && /^ph[1-4]$/.test(phaseRaw) ? t(phaseRaw, { mod: sv.chosenName }) : (phaseRaw || '');
    var missNames = joinList(sv.missing.map(function (id) { var d = sc.modules.filter(function (x) { return x.id === id; })[0]; return d ? modName(d) : id; }));
    // While nothing is missing, the hidden refusal layer still sizes the slot. Its text is the
    // longest refusal the reported modules allow: the module with the most dependencies, all of them missing.
    var nonBase = sc.modules.filter(function (m) { return !m.base; });
    var sizer = nonBase.slice().sort(function (a, b) { return (b.needs || []).length - (a.needs || []).length; })[0];
    var sizerDeps = sizer ? (sizer.needs || []).map(function (id) { var d = sc.modules.filter(function (x) { return x.id === id; })[0]; return d ? modName(d) : id; }) : [];
    var sizerLine = sizer ? t('missingLine', { mod: modName(sizer), dep: joinList(sizerDeps) || modName(sizer) }) : '';
    var unsSizerLine = t('unsignedLine', { mod: t('mod_nexus'), ver: '0.3.0' });
    var unsText = uns
      ? (app.previewFor === '/api/install/recheck' ? t('previewOnly')
        : unsChecked ? t('unsignedConfirmedSummary', { mod: sv.chosenName, ver: uns.version, n: sv.untouched })
        : t('unsignedLine', { mod: sv.chosenName, ver: uns.version }))
      : unsSizerLine;

    out += '<div class="hs-slot" data-od-id="scope-status">' +
      '<p class="hs-statusline" data-on="' + (!showRun && !refused && !uns) + '"' + (showRun || refused || uns ? '' : ' role="status" aria-live="polite"') + ' data-od-id="scope-summary">' +
        iconCls(run === 'done' ? ICON.passed : ICON.info) + '<span>' + esc(summary) + '</span></p>' +
      '<div data-on="' + showRun + '" data-od-id="scope-progress">' +
        '<div class="hs-meter__track" role="progressbar" aria-label="' + esc(t('runAria', { mod: sv.chosenName })) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '" aria-valuetext="' + esc(pct(p) + ', ' + phase) + '">' +
        '<progress class="hs-meter__bar" max="100" value="' + p + '" aria-hidden="true" tabindex="-1"></progress></div>' +
        '<div class="hs-meter__row"><span class="hs-meter__phase">' + esc(phase) + '</span><span class="hs-meter__pct" aria-hidden="true">' + esc(pct(p)) + '</span></div></div>' +
      '<div class="hs-slot__row" data-on="' + refused + '"' + (refused ? ' role="alert"' : '') + ' data-od-id="scope-refusal">' +
        '<p class="hs-statusline" data-tone="refused">' + iconCls(ICON.refused) + '<span>' + esc(app.previewFor === '/api/install/recheck' ? t('previewOnly') : refused ? (refusedText || t('missingLine', { mod: sv.chosenName, dep: missNames })) : sizerLine) + '</span></p>' +
        '<button type="button" class="hs-btn' + (refused ? ' hs-btn--primary' : '') + '" data-action="recheck" data-od-id="scope-recheck"' + (refused ? '' : ' tabindex="-1"') + '>' + esc(t('recheck')) + '</button></div>' +
      '<div class="hs-unsigned" id="hs-scope-unsigned" data-on="' + !!uns + '"' + (uns ? '' : ' aria-hidden="true" inert') + ' data-od-id="scope-unsigned">' +
        '<p class="hs-statusline" id="hs-unsigned-msg"' + (unsChecked ? ' role="status"' : ' data-tone="refused" role="alert"') + ' data-od-id="scope-unsigned-message">' +
          iconCls(unsChecked ? ICON.info : ICON.refused) + '<span>' + esc(unsText) + '</span></p>' +
        '<div class="hs-unsigned__actions">' +
          '<label class="hs-unsigned__confirm" for="hs-unsigned-confirm" data-od-id="scope-unsigned-confirm-label">' +
            '<input type="checkbox" id="hs-unsigned-confirm" data-od-id="scope-unsigned-confirm"' + (unsChecked ? ' checked' : '') + (uns ? '' : ' disabled tabindex="-1"') + '>' +
            '<span>' + esc(t('unsignedConfirm')) + '</span></label>' +
          '<button type="button" class="hs-btn' + (uns && !unsChecked ? ' hs-btn--primary' : '') + '" data-action="recheck" id="hs-unsigned-recheck" data-od-id="scope-unsigned-recheck"' + (uns ? '' : ' disabled tabindex="-1"') + '>' + esc(t('recheck')) + '</button>' +
        '</div></div>' +
      '</div>';
    return out;
  }

  function scopeCard() {
    var out = '<section class="hs-card" id="hs-sec-scope" aria-labelledby="hs-scope-h" data-od-id="install-scope">' +
      '<div class="hs-card__head"><h2 class="hs-h2" id="hs-scope-h">' + esc(t('scopeH')) + '</h2><span class="hs-card__sub">' + esc(t('scopeSub')) + '</span></div>';
    var sc = scope();
    if (!sc) {
      var defSc = sampleState().installScope;
      var defIds = defSc.modules.filter(function (m) { return !m.base; }).map(function (m) { return m.id; });
      var defSv = { choice: 'full', ids: defIds, names: defIds.map(function (id) { return t('mod_' + id); }), untouched: 0, missing: [], chosenName: t('scopeFull') };
      var phRows = '<li class="hs-scope__row"><div class="hs-scope__item" data-disabled="true"><span class="hs-scope__none" aria-hidden="true"></span>' +
        '<span class="hs-scope__id"><span class="hs-scope__name">' + esc(t('scopeFull')) + '</span><span class="hs-scope__needs">' + esc(t('scopePlaceholderRow')) + '</span></span>' +
        '<span class="hs-scope__plan"><span class="hs-tag">' + esc(t('notReportedTag')) + '</span></span></div></li>' +
        defSc.modules.map(function (m) {
          return '<li class="hs-scope__row"><div class="hs-scope__item" data-disabled="true"><span class="hs-scope__none" aria-hidden="true"></span>' +
            '<span class="hs-scope__id"><span class="hs-scope__name">' + esc(modName(m)) + '</span><span class="hs-scope__needs">' + esc(t('scopePlaceholderRow')) + '</span></span>' +
            '<span class="hs-scope__plan"><span class="hs-tag">' + esc(t('notReportedTag')) + '</span></span></div></li>';
        }).join('');
      var scopePlaceholder = '<div class="hs-placeholder-wrap" data-on="true">' +
        '<ul class="hs-scope__list" data-od-id="scope-placeholder-list">' + phRows + '</ul>' +
        '<div class="hs-slot"><p class="hs-statusline" data-on="true" data-od-id="scope-not-reported">' + iconCls(ICON.info) + '<span>' + esc(t('scopeNone')) + '</span></p></div></div>';
      return out + '<div class="hs-stack">' + sizerCopy(scopeBodyHtml(defSc, defSv, 'idle')) + scopePlaceholder + '</div></section>';
    }
    return out + scopeBodyHtml(sc, scopeView(), runState()) + '</section>';
  }

  // Check again: the request is sent the moment the button is pressed. While it runs, the slot's
  // meter layer shows its real progress: the share of the request's wait limit that has passed,
  // and 100 % when the program answers (the refusal row and the meter share one grid cell, so
  // nothing moves). The answer then updates the card; the preview, which sends nothing, ends on
  // "Preview only".
  function recheck(btn) {
    var slot = document.querySelector('[data-od-id="scope-status"]');
    var meter = slot && slot.querySelector('[data-od-id="scope-progress"]');
    var row = slot && slot.querySelector('[data-od-id="scope-refusal"]');
    if (!meter || !row || app.rechecking) return;
    app.rechecking = true;
    slot.setAttribute('aria-busy', 'true');
    btn.disabled = true;
    var unsRow = slot.querySelector('[data-od-id="scope-unsigned"]');
    var unsWasOn = !!unsRow && unsRow.getAttribute('data-on') === 'true';
    row.setAttribute('data-on', 'false'); meter.setAttribute('data-on', 'true');
    if (unsRow) unsRow.setAttribute('data-on', 'false');
    meter.querySelector('[role="progressbar"]').setAttribute('aria-label', t('recheckAria'));
    var live = app.mode === 'live';
    var soloLive = live && !!(app.state && app.state.soloInstall && !app.state.installScope);
    var recheckPath = !live ? null : (soloLive && app.choice && app.choice !== 'full' ? '/api/solo/plan' : (soloLive ? '/api/solo/clear' : '/api/install/recheck'));
    var recheckBody = soloLive && app.choice && app.choice !== 'full' ? soloBody(app.choice) : {};
    var seq = live ? soloSeqFor(recheckPath) : null;
    if (live) app.inflight++;
    if (seq !== null) app.soloOpen++;
    attempt(800, function (p) { setMeter(meter, p, t('ph1')); }, function (r) {
      app.rechecking = false;
      if (live) app.inflight--;
      if (seq !== null) app.soloOpen--;
      if (seq !== null && seq !== app.soloSeq) r = { ok: true, status: 200, json: app.state };   // superseded: keep the newer state
      slot.removeAttribute('aria-busy');
      meter.setAttribute('data-on', 'false');
      if (unsWasOn) unsRow.setAttribute('data-on', 'true'); else row.setAttribute('data-on', 'true');
      btn.disabled = false;
      if (live) { answered(recheckPath, recheckBody, r); return; }
      write('/api/install/recheck', {});
    }, 'POST', recheckPath, recheckBody);
  }

  // A new scope choice rewrites only the rows' tags and the status slot inside the
  // existing card; the section element, its rows and the radios stay in place.
  function renderScope() {
    var sec = $('hs-sec-scope');
    if (!sec) { render(false); return; }
    var tmp = document.createElement('div');
    tmp.innerHTML = scopeCard();
    var fresh = tmp.firstElementChild;
    var oldPlans = sec.querySelectorAll('.hs-scope__plan, .hs-scope__needs');
    var newPlans = fresh.querySelectorAll('.hs-scope__plan, .hs-scope__needs');
    if (oldPlans.length !== newPlans.length) { render(false); return; }
    for (var i = 0; i < oldPlans.length; i++) if (oldPlans[i].innerHTML !== newPlans[i].innerHTML) oldPlans[i].innerHTML = newPlans[i].innerHTML;
    var oldSlot = sec.querySelector('.hs-slot'), newSlot = fresh.querySelector('.hs-slot');
    if (oldSlot && newSlot) oldSlot.innerHTML = newSlot.innerHTML;
  }

  /* ---------------- release security (AC17) ---------------- */
  function securityBodyHtml(r) {
    var on = String(r.state).toLowerCase() === 'on';
    var hasRefused = !!r.refused;
    var refRel = hasRefused ? r.refused.release : '2.6.0';
    var refOther = hasRefused ? r.refused.boundTo : 'HB-INST-9C21-0457';
    var refInst = has(r.installation) ? r.installation : 'HB-INST-4F7A-2291';
    var refBanner = '<div class="hs-banner" data-tone="refused" data-on="' + hasRefused + '"' + (hasRefused ? ' role="alert" data-od-id="security-refused"' : ' aria-hidden="true"') + '>' + ICON.refused +
      '<div class="hs-banner__body"><strong>' + esc(t('boundTitle', { release: refRel })) + '</strong>' +
      '<span>' + esc(t('boundText', { other: refOther, inst: refInst })) + '</span></div></div>';
    // Stack the refusal banner and the explanatory text in one grid cell so showing a release
    // refusal never changes the card height or moves sections below.
    var out = '<div class="hs-stack">' +
      '<p class="hs-sec__text" data-on="false" aria-hidden="true">' + esc(t('secText')) + '</p>' +
      '<p class="hs-sec__text" data-on="' + (!hasRefused) + '"' + (hasRefused ? ' aria-hidden="true"' : '') + '>' + esc(on ? t('secText') : t('secOffText')) + '</p>' +
      refBanner + '</div>';
    out += '<dl class="hs-kv hs-kv--rows" data-od-id="security-facts">' +
      '<div><dt>' + esc(t('kvInstall')) + '</dt><dd>' + (has(r.installation) ? chip(r.installation) : esc(t('unknown'))) + '</dd></div>' +
      '<div><dt>' + esc(t('kvHost')) + '</dt><dd>' + esc(has(r.host) ? r.host : t('unknown')) + '</dd></div>' +
      '<div><dt>' + esc(t('kvBound')) + '</dt><dd>' + esc(r.bound ? t('boundSince', { date: t('sinceDate') }) : t('notBound')) + '</dd></div>' +
      '<div><dt>' + esc(t('kvSig')) + '</dt><dd>' + esc(r.signatureChecked ? t('sigChecked') : t('sigNotChecked')) + '</dd></div>' +
      '<div><dt>' + esc(t('kvKey')) + '</dt><dd>' + esc(r.keyHeld ? t('keyHeld') : t('keyNone')) + '</dd></div></dl>';
    var st = app.copy === 'copied' ? [ICON.passed, t('secCopied')] : app.copy === 'blocked' ? [ICON.unknown, t('copyBlocked')] : [ICON.info, t('secIdle')];
    out += '<div class="hs-card__foot"><p class="hs-statusline" role="status" aria-live="polite" data-od-id="security-copy-status">' + iconCls(st[0]) + '<span>' + esc(st[1]) + '</span></p>' +
      '<button type="button" class="hs-btn' + (r.refused ? ' hs-btn--primary' : '') + '" data-action="copy-inst" data-od-id="security-copy"' + (has(r.installation) ? '' : ' disabled') + '>' + esc(t('copyInst')) + '</button></div>';
    return out;
  }

  function securityCard() {
    var out = '<section class="hs-card" id="hs-sec-security" aria-labelledby="hs-sec-h" data-od-id="release-security">';
    var r = security();
    if (!r) {
      var defR = sampleState().releaseSecurity;
      var notRepBadge = '<span class="hs-badge" data-state="notrun" data-od-id="security-state">' + ICON.notrun + '<span>' + esc(t('notReportedTag')) + '</span></span>';
      var secPlaceholder = '<div class="hs-placeholder-wrap" data-on="true">' +
        '<p class="hs-statusline" data-od-id="security-not-reported">' + iconCls(ICON.info) + '<span>' + esc(t('secNone')) + '</span></p>' +
        '<dl class="hs-kv hs-kv--rows" data-od-id="security-placeholder-facts">' +
          '<div><dt>' + esc(t('kvInstall')) + '</dt><dd>' + esc(t('notReportedTag')) + '</dd></div>' +
          '<div><dt>' + esc(t('kvHost')) + '</dt><dd>' + esc(t('notReportedTag')) + '</dd></div>' +
          '<div><dt>' + esc(t('kvBound')) + '</dt><dd>' + esc(t('notReportedTag')) + '</dd></div>' +
          '<div><dt>' + esc(t('kvSig')) + '</dt><dd>' + esc(t('notReportedTag')) + '</dd></div>' +
          '<div><dt>' + esc(t('kvKey')) + '</dt><dd>' + esc(t('notReportedTag')) + '</dd></div></dl></div>';
      return out + '<div class="hs-card__head hs-card__head--badge"><h2 class="hs-h2" id="hs-sec-h">' + esc(t('secH')) + '</h2>' + notRepBadge + '</div>' +
        '<div class="hs-stack">' + sizerCopy(securityBodyHtml(defR)) + secPlaceholder + '</div></section>';
    }
    var on = String(r.state).toLowerCase() === 'on';
    var badgeHtml = '<span class="hs-badge" data-state="' + (on ? 'passed' : 'notrun') + '" data-od-id="security-state">' + (on ? ICON.shield : ICON.shieldOff) +
      '<span>' + esc(on ? t('secOn') : t('secOff')) + '</span></span>';
    out += '<div class="hs-card__head hs-card__head--badge"><h2 class="hs-h2" id="hs-sec-h">' + esc(t('secH')) + '</h2>' + badgeHtml + '</div>';
    return out + securityBodyHtml(r) + '</section>';
  }

  /* ---------------- end of the page: the next stages, and the way back to the section index ---------------- */
  function pageEnd() {
    var next = stages().slice(1).map(function (s, i) {
      // A link to the top of the stage screen; the click handler opens the stage there.
      return '<li><a class="hs-btn hs-pageend__stage" href="#hs-main" data-stage="' + (i + 1) + '" data-od-id="next-stage-' + esc(s.id || i + 1) + '">' +
        '<span class="hs-pageend__n" aria-hidden="true">' + esc(s.order || i + 2) + '</span>' + esc(stageName(s)) + '</a></li>';
    }).join('');
    return '<nav class="hs-pageend" id="hs-sec-end" aria-labelledby="hs-end-h" data-od-id="page-end">' +
      '<div class="hs-pageend__head"><h2 class="hs-h2" id="hs-end-h">' + esc(t('endH')) + '</h2>' +
      '<a class="hs-totop" href="#hs-sections" data-od-id="back-to-top">' + esc(t('toTop')) + '</a></div>' +
      '<p class="hs-card__sub">' + esc(t('endLead')) + '</p>' +
      '<ol class="hs-pageend__list">' + next + '</ol></nav>';
  }

  /* ---------------- Legacy Coredaemon selection ---------------- */
  var LC_GROUPS = [
    { id: 'all', api: null },
    { id: 'base', api: 'core', alias: ['coredaemonbase', 'coredaemon', 'core'] },
    { id: 'web', api: 'web-shell', alias: ['webshell'] },
    { id: 'sm', api: 'software-module', alias: ['javapythonmodules', 'softwaremodule', 'modules'] },
    { id: 'xa', api: 'webapp-app', alias: ['webappapps', 'webappapp', 'apps'] },
    { id: 'xp', api: 'webapp-plugin', alias: ['webappplugins', 'webappplugin', 'plugins'] }
  ];

  function lcData() {
    var d = app.state && app.state.legacyCoredaemon;
    return d && typeof d === 'object' && (Array.isArray(d.items) || Array.isArray(d.repos)) ? d : null;
  }
  function lcRawList(d) {
    if (!d) return [];
    var raw = Array.isArray(d.items) ? d.items : (Array.isArray(d.repos) ? d.repos : []);
    return raw.map(function (r) {
      if (!r) return null;
      var name = has(r.id) ? r.id : (has(r.repo) ? r.repo : (has(r.name) ? r.name : ''));
      if (!name) return null;
      return { repo: name, group: r.group, kind: has(r.kind) ? r.kind : r.language, version: r.version, selected: r.selected !== false };
    }).filter(Boolean);
  }
  function lcBusy() { return !!app.lc.timer || app.lc.inflight > 0; }
  // Take the server selection unless a local change is still on its way.
  function lcSync() {
    var d = lcData();
    if (!d) { app.lc.sel = null; return; }
    if (lcBusy() && app.lc.sel) return;
    var m = {};
    lcRawList(d).forEach(function (r) { m[r.repo] = r.selected; });
    app.lc.sel = m;
  }
  function lcGroup(r) {
    var g = String(r.group == null ? '' : r.group).toLowerCase().replace(/[^a-z]/g, '');
    for (var i = 1; i < LC_GROUPS.length; i++) {
      if (g === LC_GROUPS[i].id || LC_GROUPS[i].alias.indexOf(g) >= 0) return LC_GROUPS[i].id;
    }
    var n = String(r.repo || '');
    if (/^-SM-/i.test(n)) return 'sm';
    if (/^-XA-/i.test(n)) return 'xa';
    if (/^-XP-/i.test(n)) return 'xp';
    if (/^WEB/i.test(n)) return 'web';
    return 'base';
  }
  function lcRepos() { return lcRawList(lcData()); }
  function lcIsSel(r) { return !!(app.lc.sel && app.lc.sel[r.repo]); }
  function lcVisible() {
    var q = app.lc.filter.trim().toLowerCase();
    return lcRepos().filter(function (r) {
      return (app.lc.group === 'all' || lcGroup(r) === app.lc.group) && (!q || String(r.repo).toLowerCase().indexOf(q) >= 0);
    });
  }
  function lcSelectedNames() { return lcRepos().filter(lcIsSel).map(function (r) { return r.repo; }); }

  // Local state changes at once; the live server receives SetupWebHost-compatible payloads.
  function lcPostPayloads(payloads) {
    if (app.mode !== 'live' || !payloads.length) return;
    app.lc.inflight++;
    var chain = Promise.resolve();
    payloads.forEach(function (body) {
      chain = chain.then(function () { return write('/api/legacy-coredaemon/selection', body); });
    });
    chain.then(function () {
      app.lc.inflight--;
      if (!lcBusy()) { lcSync(); render(false); }
    });
  }
  function lcSet(repos, on, explicitBody) {
    if (!app.lc.sel) return;
    repos.forEach(function (r) { app.lc.sel[r.repo] = on; });
    render(false);
    if (app.mode !== 'live') return;
    if (explicitBody) { lcPostPayloads([explicitBody]); return; }
    var payloads = repos.map(function (r) { return { id: r.repo, selected: !!on }; });
    lcPostPayloads(payloads);
  }

  function legacyCard() {
    var d = lcData();
    var out = '<section class="hs-card" id="hs-sec-legacy" aria-labelledby="hs-lc-h" data-od-id="legacy-coredaemon">' +
      '<div class="hs-card__head"><h2 class="hs-h2" id="hs-lc-h">' + esc(t('lcH')) + '</h2>' +
      '<span class="hs-card__sub">' + esc(t('lcSub')) + '</span></div>';
    if (!d) {
      var defPkg = '<span class="hs-stack"><span data-on="true">' + chip('HummingBird_0.00.00-0.zip') + '</span></span>';
      var sizerBundle = '<div class="hs-lc__bundle">' +
        '<label class="hs-lc__pick"><input type="checkbox" class="hs-check">' +
        '<span class="hs-lc__id"><span class="hs-lc__title">HB — Legacy Coredaemon</span>' + defPkg + '</span></label>' +
        '<span class="hs-lc__sum">' + esc(t('lcSelected', { a: 15, b: 15 })) + '</span>' +
        '<button type="button" class="hs-btn hs-lc__drill">' + esc(t('lcConfigure')) + '</button></div>';
      return out + '<div class="hs-stack">' + sizerCopy(sizerBundle) +
        '<p class="hs-statusline" data-on="true" data-od-id="legacy-not-reported">' + iconCls(ICON.info) +
        '<span>' + esc(t('lcNone')) + '</span></p></div></section>';
    }
    var repos = lcRepos();
    var total = repos.length;
    var count = repos.filter(lcIsSel).length;
    var pkgHtml = '<span class="hs-stack">' +
      '<span data-on="false" aria-hidden="true">' + chip('HummingBird_0.00.00-0.zip') + '</span>' +
      '<span data-on="true">' + (has(d.artifact) ? chip(d.artifact) : has(d.packageName) ? chip(d.packageName) : '<span class="hs-hint" data-od-id="legacy-package-not-reported">' + esc(t('lcPkgNone')) + '</span>') + '</span></span>';

    out += '<div class="hs-lc__bundle" data-od-id="legacy-bundle">' +
      '<label class="hs-lc__pick"><input type="checkbox" class="hs-check" id="hs-lc-all" aria-describedby="hs-lc-sum"' +
      (total && count === total ? ' checked' : '') + (total ? '' : ' disabled') + ' data-od-id="legacy-bundle-toggle">' +
      '<span class="hs-lc__id"><span class="hs-lc__title">HB — Legacy Coredaemon</span>' + pkgHtml + '</span></label>' +
      '<span class="hs-lc__sum" id="hs-lc-sum" role="status" aria-live="polite">' + esc(t('lcSelected', { a: count, b: total })) + '</span>' +
      '<button type="button" class="hs-btn hs-lc__drill" id="hs-lc-drill" data-action="lc-drill" aria-haspopup="dialog" data-od-id="legacy-configure">' +
      esc(t('lcConfigure')) + '</button></div>';

    var vis = lcVisible();
    var pills = LC_GROUPS.map(function (g) {
      return '<button type="button" class="hs-pill" id="hs-lc-g-' + g.id + '" data-action="lc-group" data-group="' + g.id + '" aria-pressed="' + (app.lc.group === g.id) + '">' + esc(t('g_' + g.id)) + '</button>';
    }).join('');
    var rows = vis.length ? '<ul class="hs-lc__list">' + vis.map(function (r) {
      var i = repos.indexOf(r);
      return '<li class="hs-lc__row"><label class="hs-lc__item" data-od-id="legacy-repo-' + i + '">' +
        '<input type="checkbox" class="hs-check" id="hs-lc-r-' + i + '" data-lc-repo="' + esc(r.repo) + '"' + (lcIsSel(r) ? ' checked' : '') + '>' +
        '<span class="hs-lc__repo">' + chip(r.repo) + '</span>' +
        '<span class="hs-lc__meta"><span class="hs-tag">' + esc(has(r.kind) ? kindWord(r.kind) : t('unknown')) + '</span>' +
        '<span class="hs-tag hs-tag--mono">' + esc(has(r.version) ? r.version : t('unknown')) + '</span></span></label></li>';
    }).join('') + '</ul>' : '<p class="hs-lc__empty">' + esc(t('lcEmpty')) + '</p>';

    // The component list opens as a dialog above the page, so opening it moves nothing on the page.
    out += '<dialog class="hs-dialog" id="hs-lc-panel" aria-labelledby="hs-lc-dlg-h" data-od-id="legacy-components">' +
      '<div class="hs-dialog__head"><h3 class="hs-h2" id="hs-lc-dlg-h">' + esc(t('lcDlgH')) + '</h3>' +
      '<span class="hs-lc__sum" role="status" aria-live="polite">' + esc(t('lcSelected', { a: count, b: total })) + '</span></div>' +
      '<div class="hs-lc__panel">' +
      '<div class="hs-field"><label class="hs-sr" for="hs-lc-filter">' + esc(t('lcFilter')) + '</label>' +
      '<input class="hs-input" id="hs-lc-filter" type="search" placeholder="' + esc(t('lcFilterPh')) + '" autocomplete="off" spellcheck="false" value="' + esc(app.lc.filter) + '"></div>' +
      '<div class="hs-lc__pills" role="group" aria-label="' + esc(t('lcGroupAria')) + '">' + pills + '</div>' +
      '<div class="hs-lc__actions">' +
      '<button type="button" class="hs-btn" id="hs-lc-sel" data-action="lc-select" aria-label="' + esc(t('lcSelAllAria')) + '"' + (vis.length ? '' : ' disabled') + '>' + esc(t('lcSelAll')) + '</button>' +
      '<button type="button" class="hs-btn" id="hs-lc-desel" data-action="lc-deselect" aria-label="' + esc(t('lcDeselAllAria')) + '"' + (vis.length ? '' : ' disabled') + '>' + esc(t('lcDeselAll')) + '</button>' +
      '<span class="hs-lc__count" role="status" aria-live="polite">' + esc(t('lcShowing', { a: vis.length, b: total })) + '</span></div>' +
      '<div class="hs-lc__view" id="hs-lc-view" tabindex="0" role="region" aria-label="' + esc(t('lcReposAria')) + '">' + rows + '</div></div>' +
      '<div class="hs-dialog__foot"><button type="button" class="hs-btn hs-btn--primary" data-action="lc-close" data-od-id="legacy-components-done">' + esc(t('lcDone')) + '</button></div></dialog>';
    return out + '</section>';
  }

  function fieldValue(r, field) {
    var k = r.moduleId + '|' + field;
    return Object.prototype.hasOwnProperty.call(app.dirty, k) ? app.dirty[k] : (r[field] == null ? '' : r[field]);
  }

  function moduleRow(r, busy) {
    var id = esc(r.moduleId);
    var safe = String(r.moduleId).replace(/[^A-Za-z0-9_-]/g, '_');
    var mode = String(fieldValue(r, 'mode')).toLowerCase();
    var dis = busy ? ' disabled' : '';
    // "native" and "docker" are the mode names the program uses; they stay the same in German (Glossary).
    var seg = ['native', 'docker'].map(function (m) {
      return '<label class="hs-seg__opt"><input type="radio" name="mode-' + safe + '" value="' + m + '" data-module="' + id + '" data-field="mode"' + (mode === m ? ' checked' : '') + dis + '><span>' + m + '</span></label>';
    }).join('');
    // The path field is always present so switching native/docker changes it in place:
    // in docker mode it is disabled and empty, and the hint under it says no path is needed.
    // The message lives in the hint (full width, wraps), never in the placeholder, so it is never cut.
    var native = mode === 'native';
    // One visible hint line whose text changes in place. Two hidden copies of both texts sit in the
    // same grid cell and size it to the longer one, so switching the mode never changes the row height.
    var hid = 'nph-' + safe;
    var path = '<div class="hs-field"><label class="hs-label" for="np-' + safe + '">' + esc(t('nativePath')) + '</label><input class="hs-input hs-input--mono" id="np-' + safe + '" type="text" spellcheck="false" autocomplete="off" aria-describedby="' + hid + '" data-module="' + id + '" data-field="nativePath" value="' + esc(native ? fieldValue(r, 'nativePath') : '') + '"' +
      (native ? dis : ' disabled') + '>' +
      '<span class="hs-hint hs-stack" data-od-id="native-path-hint-' + esc(safe) + '"><span id="' + hid + '" data-on="true">' + esc(native ? t('pathHintNative') : t('pathHintDocker')) + '</span>' +
      '<span aria-hidden="true" data-on="false">' + esc(t('pathHintNative')) + '</span>' +
      '<span aria-hidden="true" data-on="false">' + esc(t('pathHintDocker')) + '</span></span></div>';
    var kind = has(r.moduleKind) ? kindWord(r.moduleKind) : t('unknownKind');
    return '<div class="hs-mod" role="listitem" data-od-id="module-' + esc(safe) + '">' +
      '<div class="hs-mod__id"><span class="hs-mod__name">' + esc(r.moduleName) + '</span><span class="hs-mod__kind"><span class="hs-tag">' + esc(kind) + '</span></span></div>' +
      '<div class="hs-field"><label class="hs-label" for="pr-' + safe + '">' + esc(t('product')) + '</label><input class="hs-input" id="pr-' + safe + '" type="text" autocomplete="off" data-module="' + id + '" data-field="product" value="' + esc(fieldValue(r, 'product')) + '"' + dis + '></div>' +
      '<fieldset class="hs-seg" aria-label="' + esc(t('modeFor', { name: r.moduleName })) + '"><legend class="hs-sr">' + esc(t('modeFor', { name: r.moduleName })) + '</legend>' + seg + '</fieldset>' +
      path + '</div>';
  }

  /* ---------------- render: main ---------------- */
  // The banner is drawn after the screen, so a link in it only names a card that is on screen.
  // A banner-only render still updates the footer, because a banner can block Install.
  function render(bannerOnly) {
    if (bannerOnly || app.mode === 'fatal' || !app.state) { renderBanner(); renderFooter(); return; }
    var list = stages();
    if (app.selected >= list.length) app.selected = 0;
    renderStepper();
    renderFooter();

    // Keep focus and caret across re-renders.
    var a = document.activeElement, focusKey = null, selStart = null, selEnd = null;
    if (a && $('hs-screen').contains(a)) {
      focusKey = a.getAttribute('data-action') ? '[data-action="' + a.getAttribute('data-action') + '"]' : null;
      if (a.id) focusKey = '#' + a.id;
      if (a.type === 'radio') focusKey = 'input[name="' + a.name + '"][value="' + a.value + '"]';
      try { selStart = a.selectionStart; selEnd = a.selectionEnd; } catch (e) { /* not a text field */ }
    }

    var lcView = $('hs-lc-view'), lcTop = lcView && !app.lc.resetScroll ? lcView.scrollTop : 0;
    app.lc.resetScroll = false;

    var stage = list[app.selected];
    var html = !stage ? emptyHtml() : (stage.id === 'access' || stage.id === 'access-context' || stage.order === 1 || app.selected === 0) ? accessScreen(stage) : stageScreen(stage, app.selected);
    $('hs-screen').innerHTML = html;

    lcView = $('hs-lc-view');
    if (lcView) lcView.scrollTop = lcTop;
    var lcAll = $('hs-lc-all');
    if (lcAll) { var n = lcSelectedNames().length; lcAll.indeterminate = n > 0 && n < lcRepos().length; }
    var dlg = $('hs-lc-panel');
    if (dlg && app.lc.open && !dlg.open && dlg.showModal) dlg.showModal();
    renderBanner();

    if (focusKey) {
      var el = document.querySelector('#hs-screen ' + focusKey);
      if (el && !el.disabled) {
        el.focus({ preventScroll: true });
        if (selStart != null) { try { el.setSelectionRange(selStart, selEnd); } catch (e) { /* ignore */ } }
      }
    }
  }

  function fatal(kind) {
    app.mode = 'fatal';
    app.fatalKind = kind;
    renderConn();
    $('hs-stepper').parentNode.hidden = true;
    document.querySelector('.hs-layout').classList.add('hs-layout--single');
    var msg = kind === 'key' ? [t('fatalKey1'), t('fatalKey2')] : [t('fatalDown1'), t('fatalDown2')];
    $('hs-screen').innerHTML = '<div class="hs-fatal" role="alert" data-od-id="fatal-' + kind + '"><span class="hs-empty__glyph">' + ICON.refused + '</span>' +
      // The fix step is set in strong text, so the screen names the one step that resolves it.
      '<h1 class="hs-h1">' + esc(msg[0]) + '</h1><p class="hs-lead"><strong>' + esc(msg[1]) + '</strong></p></div>';
    renderFooter();
  }

  /* ---------------- events ---------------- */
  function sendAnswer(moduleId, field, value) {
    var k = moduleId + '|' + field;
    clearTimeout(app.timers[k]);
    delete app.timers[k];
    write('/api/interview/answer', { moduleId: moduleId, field: field, value: value }).then(function (ok) {
      if (ok && app.dirty[k] === value) delete app.dirty[k];
      if (app.mode === 'live') render(false);
    });
  }

  function copyInstallation() {
    var r = security();
    if (!r || !has(r.installation)) return;
    // Only the copy status line changes, in place; the screen is not rebuilt.
    var done = function (state) {
      app.copy = state;
      var line = document.querySelector('[data-od-id="security-copy-status"]');
      if (!line) { render(false); return; }
      var st = state === 'copied' ? [ICON.passed, t('secCopied')] : state === 'blocked' ? [ICON.unknown, t('copyBlocked')] : [ICON.info, t('secIdle')];
      line.innerHTML = iconCls(st[0]) + '<span>' + esc(st[1]) + '</span>';
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(r.installation).then(function () { done('copied'); }, function () { done('blocked'); });
    } else done('blocked');
  }

  document.addEventListener('click', function (e) {
    // A stage button (stepper, next stages) or the footer link to the blocking stage opens that stage.
    var st = e.target.closest('[data-stage], [data-stage-go]');
    if (st) {
      if (!app.state) return;
      e.preventDefault();
      app.selected = Number(st.getAttribute('data-stage') || st.getAttribute('data-stage-go'));
      render(false);
      var s = $('hs-screen'); s.classList.remove('hs-screen-in'); void s.offsetWidth; s.classList.add('hs-screen-in');
      var h = document.querySelector('#hs-screen .hs-h1');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      window.scrollTo(0, 0);
      // The activation link opens Access & context and lands the Device activation card in view.
      var goT = st.getAttribute('data-go-target'), tgt = goT && document.getElementById(goT);
      if (tgt) {
        // Offset by the real sticky header height (it is taller on a phone) plus one spacing step.
        var hdr = document.querySelector('.hs-header'), gap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hs-4')) || 0;
        var pad = (hdr ? hdr.getBoundingClientRect().height : 0) + gap;
        window.scrollTo(0, Math.max(0, tgt.getBoundingClientRect().top + window.scrollY - pad));
      }
      return;
    }
    if (e.target.closest('#hs-install')) {
      var chosen = app.choice || 'full';
      var soloLive = app.mode === 'live' && !!(app.state && app.state.soloInstall && !app.state.installScope);
      if (soloLive) {
        if (chosen === 'full') write('/api/setup/install', {});
        else {
          var ib = soloBody(chosen);
          if (ib.acceptUnsignedBuildOutput && !optInVisible(chosen)) delete ib.acceptUnsignedBuildOutput;   // backstop
          write('/api/solo/install', ib);
        }
      } else {
        write('/api/install', { scope: chosen });
      }
      return;
    }
    var act = e.target.closest('[data-action]');
    if (!act) return;
    var a = act.getAttribute('data-action');
    if (a === 'dismiss') { app.banner = null; render(true); return; }
    if (a === 'lc-drill') { app.lc.open = true; render(false); var d = $('hs-lc-panel'); if (d && !d.open && d.showModal) d.showModal(); return; }
    if (a === 'lc-close') { app.lc.open = false; var dc = $('hs-lc-panel'); if (dc && dc.open) dc.close(); var b = $('hs-lc-drill'); if (b) b.focus(); return; }
    if (a === 'lc-group') { app.lc.group = act.getAttribute('data-group') || 'all'; app.lc.resetScroll = true; render(false); return; }
    if (a === 'lc-select' || a === 'lc-deselect') {
      var on = a === 'lc-select';
      var q = app.lc.filter.trim();
      var grpDef = LC_GROUPS.filter(function (g) { return g.id === app.lc.group; })[0];
      if (!q && app.lc.group === 'all') lcSet(lcRepos(), on, { all: on });
      else if (!q && grpDef && grpDef.api) lcSet(lcVisible(), on, { group: grpDef.api, selected: on });
      else lcSet(lcVisible(), on);
      return;
    }
    if (a === 'copy-inst') { copyInstallation(); return; }
    if (a === 'recheck') { recheck(act); return; }
    if (a === 'reconnect') { reconnect(act); return; }
    if (a === 'apply-secret') {
      var inp = $('hs-activation-secret');
      var raw = (inp ? inp.value : app.activationSecret) || '';
      var cleaned = raw.replace(/\s+/g, '');
      app.activationSecret = cleaned;
      if (!cleaned) {
        setBanner({ tone: 'info', title: 'Paste the signed HBS1 secret into the box first.' });
        render(true);
        return;
      }
      app.activationError = null;
      write('/api/activation/apply', { secret: cleaned }).then(function (ok) {
        if (ok) {
          app.activationSecret = '';
          app.activationError = null;
          setBanner({ tone: 'passed', title: 'Device secret applied and saved.' });
        } else {
          app.activationError = 'activation_refused';
        }
        render(true);
      });
      return;
    }
    if (a === 'save-first-tenant') {
      var tName = ($('hs-ft-name') || {}).value || '';
      var tSlug = ($('hs-ft-slug') || {}).value || '';
      var tComp = ($('hs-ft-company') || {}).value || '';
      var tEmail = ($('hs-ft-email') || {}).value || '';
      var tCtry = ($('hs-ft-country') || {}).value || '';
      var tNotes = ($('hs-ft-notes') || {}).value || '';
      write('/api/tenant/configure', {
        tenantName: tName, tenantSlug: tSlug, companyName: tComp,
        contactEmail: tEmail, country: tCtry, notes: tNotes
      }).then(function (ok) {
        if (ok) { setBanner({ tone: 'passed', title: 'First tenant saved and pulsed to Hummingbird Device Seal.' }); render(true); }
      });
      return;
    }
    if (a === 'save-offline-folder') {
      var offVal = ($('hs-offline-folder') || {}).value || '';
      write('/api/deployment/source', { kind: 'offline', offlineFolder: offVal }).then(function (ok) {
        if (ok) { setBanner({ tone: 'info', title: 'Offline package folder checked.' }); render(true); }
      });
      return;
    }
    if (a === 'run-checks') {
      write('/api/setup/evaluate', {}).then(function (ok) {
        if (ok && ok.gates && ok.gates.canInstall) setBanner({ tone: 'passed', title: 'All host checks passed. Install is now enabled.' });
        else if (ok && ok.gates && ok.gates.hostChecksSummary) setBanner({ tone: 'refused', title: ok.gates.hostChecksSummary });
        render(true);
      });
      return;
    }
    if (a === 'toggle-admin-pass') {
      app.adminPassShown = !app.adminPassShown;
      render(false);
      return;
    }
    if (a === 'copy-admin-user') {
      var u = app.state && app.state.adminCredentials && app.state.adminCredentials.username;
      copyTextFallback(u);
      setBanner({ tone: 'passed', title: 'Admin username copied to clipboard.' });
      render(true);
      return;
    }
    if (a === 'copy-admin-pass') {
      var pw = app.state && app.state.adminCredentials && app.state.adminCredentials.password;
      copyTextFallback(pw);
      setBanner({ tone: 'passed', title: 'Admin password copied to clipboard.' });
      render(true);
      return;
    }
    if (a === 'load') {
      var ta = $('hs-readback');
      app.readbackText = ta ? ta.value : app.readbackText;
      write('/api/interview/readback', { text: app.readbackText });
      return;
    }
    if (a === 'submit') { write('/api/interview/submit', {}); }
  });

  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.id === 'hs-readback') { app.readbackText = el.value; return; }
    if (el.id === 'hs-activation-secret') { app.activationSecret = el.value; return; }
    if (el.id === 'hs-lc-filter') { app.lc.filter = el.value; app.lc.resetScroll = true; render(false); return; }
    var mod = el.getAttribute('data-module'), field = el.getAttribute('data-field');
    if (!mod || field === 'mode') return;
    var k = mod + '|' + field;
    app.dirty[k] = el.value;
    clearTimeout(app.timers[k]);
    app.timers[k] = setTimeout(function () { sendAnswer(mod, field, app.dirty[k]); }, DEBOUNCE_MS);
  });

  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.name === 'hs-scope') {
      // The tags, the summary line and the Install label change in place at once.
      app.choice = el.value;
      // A confirmation belongs to one module and is dropped when another is chosen.
      if (app.acceptUnsigned !== el.value) app.acceptUnsigned = null;
      renderFooter();
      renderScope();
      if (app.mode === 'live') {
        var soloLive = !!(app.state && app.state.soloInstall && !app.state.installScope);
        if (soloLive) {
          if (el.value === 'full') write('/api/solo/clear', {});
          else write('/api/solo/plan', soloBody(el.value));
        } else {
          write('/api/install/scope', { scope: el.value });
        }
      }
      return;
    }
    if (el.name === 'hs-release-source' && el.checked) {
      var offEl = $('hs-offline-folder');
      write('/api/deployment/source', { kind: el.value, offlineFolder: offEl ? offEl.value : '' });
      return;
    }
    if (el.name === 'hs-suite-mode' && el.checked) {
      write('/api/deployment/mode', { mode: el.value });
      return;
    }
    if (el.id === 'hs-unsigned-confirm') {
      // The operator's explicit choice for unsigned build output; unchecking takes it back before Install.
      var forMod = app.choice && app.choice !== 'full' ? app.choice : null;
      app.acceptUnsigned = el.checked && forMod ? forMod : null;
      app.optInResent = false;
      app.previewFor = null;
      renderFooter();
      renderScope();
      // The plan is asked again either way in live mode, so the program's state always matches the operator's choice.
      if (forMod && app.mode === 'live') write('/api/solo/plan', soloBody(forMod));
      return;
    }
    if (el.id === 'hs-confirm') { write('/api/interview/confirm', { confirmed: !!el.checked }).then(function () { if (app.mode === 'live') render(false); }); return; }
    if (el.id === 'hs-lc-all') { lcSet(lcRepos(), !!el.checked, { all: !!el.checked }); return; }
    if (el.hasAttribute('data-lc-repo')) {
      var repo = el.getAttribute('data-lc-repo');
      lcSet(lcRepos().filter(function (r) { return r.repo === repo; }), !!el.checked, { id: repo, selected: !!el.checked });
      return;
    }
    var mod = el.getAttribute('data-module'), field = el.getAttribute('data-field');
    if (!mod) return;
    if (field === 'mode') {
      app.dirty[mod + '|mode'] = el.value;
      // The Native path field of this row changes in place: enabled in native mode; in docker
      // mode disabled and empty, and its hint line says no path is needed.
      var np = document.querySelector('input[data-module="' + CSS.escape(mod) + '"][data-field="nativePath"]');
      if (np) {
        var native = el.value === 'native';
        np.disabled = !native;
        if (!native) np.value = '';
        var hint = $(np.getAttribute('aria-describedby'));
        if (hint) hint.textContent = native ? t('pathHintNative') : t('pathHintDocker');
      }
      sendAnswer(mod, 'mode', el.value);
      return;
    }
    if (app.timers[mod + '|' + field]) sendAnswer(mod, field, el.value);
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
