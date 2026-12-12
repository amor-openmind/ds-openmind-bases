/* Design script for multi-server-topology/index.html: scene switching, demo state, and product hook events. */
(function () {
  var params = new URLSearchParams(window.location.search);
  var scene = (params.get('scene') || 'control-plane').toLowerCase();
  var lang = (params.get('lang') || 'en').toLowerCase() === 'de' ? 'de' : 'en';
  document.documentElement.lang = lang;

  var STR = {
    en: {
      docTitle: 'Hummingbird Setup — Server Role & Multi-Server Topology',
      skipLink: 'Skip to server role and topology',
      brandName: 'Hummingbird Setup',
      brandBy: 'powered by OPEN MIND',
      pageTitle: 'Server role and multi-server topology',
      pageLead: 'Choose whether this host runs the Hummingbird Control Plane or operates as a Standalone Module Node without Admin Dashboard, enforce BigDataConnector isolation, onboard existing Legacy CoreDaemon instances, and configure remote or offline registration.',
      tryAgain: 'Try again',
      roleHeading: '1. Server role',
      roleSub: 'Determines whether Admin Dashboard runs on this host',
      roleLegend: 'Select server role',
      roleCpTitle: 'Control Plane',
      roleCpTag: 'Includes Admin Dashboard',
      roleCpDesc: 'Hosts Admin Dashboard, User Management, and canonical inventory for this site and any connected module nodes.',
      roleNodeTitle: 'Standalone Module Node',
      roleNodeTag: 'Without Admin Dashboard',
      roleNodeDesc: 'Runs only selected workload modules (such as BigDataConnector or CoreDaemon) and registers with a remote Control Plane.',
      roleNoteCp: 'Admin Dashboard and User Management are enabled on this Control Plane host.',
      roleNoteNode: 'Admin Dashboard will not be installed on this host. Complete remote or offline registration in section 4.',
      modulesHeading: '2. Local modules and co-location rules',
      modulesSub: 'BigDataConnector cannot share a server with Legacy CoreDaemon or CoreDaemon v2',
      clearConflict: 'Deselect conflicting module',
      descBdc: 'Dedicated analytics and data ingestion service. Cannot run on the same server as Legacy CoreDaemon or CoreDaemon v2.',
      descCdv2: 'Primary manufacturing service bundle. Incompatible with BigDataConnector on the same host.',
      descCdLegacy: 'Native Legacy CoreDaemon installed directly on this machine. Locks BigDataConnector when enabled.',
      lockNoneTitle: 'No co-location conflict on this host',
      lockNoneText: 'BigDataConnector (BDC) and CoreDaemon services must be placed on separate servers. Selecting one locks the incompatible option automatically.',
      lockBdcTitle: 'Anti-co-location lock active: CoreDaemon disabled',
      lockBdcText: 'BigDataConnector (BDC) is selected on this server, so CoreDaemon v2 and Legacy CoreDaemon are locked. Run CoreDaemon on a separate host or deselect BDC.',
      lockCdTitle: 'Anti-co-location lock active: BigDataConnector disabled',
      lockCdText: 'A CoreDaemon service is selected on this server, so BigDataConnector (BDC) is locked. Run BDC on its own module node or deselect CoreDaemon.',
      selected: 'Selected',
      notSelected: 'Not selected',
      lockedOut: 'Locked (anti-co-location)',
      legacyHeading: '3. Existing Legacy CoreDaemon onboarding',
      legacySub: 'Register existing EVAL and PROD Legacy CoreDaemon servers into canonical inventory',
      legHostLabel: 'Host or server name',
      legEnvLabel: 'Environment',
      legPathLabel: 'Installation path or endpoint',
      legFootNote: 'Added hosts appear in Admin Dashboard and System Sync without modifying their running binaries.',
      legAddBtn: 'Add Legacy CoreDaemon',
      legEmptyTitle: 'No Legacy CoreDaemon hosts onboarded',
      legEmptyText: 'Enter an existing EVAL or PROD Legacy CoreDaemon server above to include it in the Hummingbird site topology.',
      legMissing: 'Enter both a server name and an installation path or endpoint.',
      colHost: 'Server',
      colEnv: 'Environment',
      colPath: 'Path / Endpoint',
      colStatus: 'Status',
      colAction: 'Action',
      removeBtn: 'Remove',
      restoreBtn: 'Restore',
      removedStatus: 'Removed',
      onboardedStatus: 'Ready to register',
      handoffHeading: '4. Remote Admin Dashboard and offline registration',
      handoffSub: 'Connect a Standalone Module Node to the Control Plane or export an offline registration bundle',
      handoffSubCp: 'Not required on a Control Plane host — Admin Dashboard runs locally',
      handoffCpNote: 'Switch to Standalone Module Node in section 1 to connect to a remote Control Plane or export an offline registration bundle.',
      cpAdminVal: 'Installed locally on this Control Plane host',
      cpEnrollLabel: 'Remote node enrollment',
      cpEnrollVal: 'Issue one-time node codes in Admin Dashboard > Nodes',
      cpOfflineLabel: 'Air-gapped node import',
      cpOfflineVal: 'Import signed bundles in Admin Dashboard > Nodes > Offline Import',
      cpAuditLabel: 'Local inventory scope',
      cpAuditVal: 'Stores site topology, local modules, and onboarded Legacy CoreDaemon hosts',
      switchOffline: 'Switch to Offline registration bundle',
      handoffModeLegend: 'Registration method',
      modeRemote: 'Remote Admin Dashboard',
      modeOffline: 'Offline registration bundle',
      adminUrlLabel: 'Control Plane HTTPS URL',
      adminUrlHint: 'HTTPS endpoint of the Control Plane running Admin Dashboard.',
      joinTokenLabel: 'One-time node registration code',
      joinTokenHint: 'Short-lived enrollment code generated on the Control Plane.',
      remoteProgressText: 'Verifying Control Plane reachability and node registration…',
      remoteIdleStatus: 'Not verified yet.',
      remoteVerifiedStatus: 'Control Plane reachable and registration code verified.',
      remoteCodeMissingStatus: 'Enter the one-time node registration code from Admin Dashboard > Nodes before verifying.',
      remoteErrorStatus: 'Could not reach https://cp.plant.local:8443. Check network access, then verify again or switch to Offline registration bundle above.',
      remoteVerifyBtn: 'Verify and register node',
      offlinePayloadLabel: 'Signed node registration bundle',
      offlineHint: 'Transfer this JSON file to the air-gapped Control Plane and import it under Admin Dashboard > Nodes > Offline Import.',
      offlineProgressText: 'Preparing signed offline registration bundle…',
      offlineIdleStatus: 'Ready to copy or export for offline Admin Dashboard import.',
      offlineCopied: 'Registration bundle copied to clipboard.',
      offlineExported: 'Offline registration bundle ready for transfer.',
      phHost: 'e.g. legacy-prod-02.plant.local',
      phPath: 'e.g. D:\\Hummingbird\\CoreDaemon',
      phToken: 'Issued in Admin Dashboard > Nodes',
      copyBundle: 'Copy bundle',
      exportBundle: 'Export registration file',
      summaryHeading: 'Topology summary',
      sumRole: 'Server role',
      sumAdmin: 'Admin Dashboard',
      sumModules: 'Local modules',
      sumColoc: 'BDC isolation',
      sumLegacy: 'Legacy hosts',
      sumHandoff: 'Registration',
      adminLocal: 'Installed locally',
      adminRemote: 'Not installed (remote Control Plane)',
      colocOk: 'Satisfied',
      colocLocked: 'Enforced (anti-co-location lock)',
      handoffLocal: 'Local Control Plane',
      handoffRemote: 'Remote Admin Dashboard',
      handoffOffline: 'Offline registration bundle',
      rulesHeading: 'Placement checks',
      ruleAdmin: 'Single Admin Dashboard per site',
      ruleBdc: 'BDC separated from CoreDaemon',
      ruleHandoff: 'Control Plane handoff ready',
      passed: 'Passed',
      refused: 'Refused',
      handoffNotVerified: 'Not verified',
      handoffVerifying: 'Verifying',
      validBadge: 'Valid',
      blockedBadge: 'Action required',
      unverifiedBadge: 'Verification needed',
      verifyingBadge: 'Verifying',
      footerNote: 'Topology settings are validated before any service starts. Changing server role never modifies existing Legacy CoreDaemon servers.',
      footerBlockedUnverified: 'Verify remote registration or switch to Offline registration bundle in section 4 before saving topology.',
      footerBlockedBusy: 'Wait for remote registration verification to finish before saving topology.',
      footerBlockedError: 'Save is disabled while remote registration is unreachable. Resolve the connection in section 4 or use the recovery actions in the banner.',
      footerSaved: 'Topology saved. Server role, module placement, and registration settings are ready for setup.',
      saveProgressText: 'Saving topology settings…',
      saveProgAria: 'Saving topology settings',
      saveSectionAria: 'Save topology',
      continueSetup: 'Save topology and continue',
      noneSelected: 'None selected',
      filterAll: 'All',
      onPage: 'On this page:',
      sectionsAria: 'Sections on this page',
      navRole: 'Server role',
      navModules: 'Local modules',
      navLegacy: 'Legacy CoreDaemon onboarding',
      navHandoff: 'Registration',
      endLink: 'End of page',
      endH: 'End of the server role and topology page',
      toTop: 'Back to top',
      nameCdLegacy: 'Legacy CoreDaemon (local host)',
      actChecks: 'Review placement checks',
      modFilterLabel: 'Module filter',
      modFilterOpen: 'Can select',
      modFilterLocked: 'Locked',
      showingMods: function (a, b) { return 'Showing ' + a + ' of ' + b + ' modules'; },
      legFilterLabel: 'Legacy CoreDaemon environment filter',
      goToOfflineBundle: 'Go to offline bundle',
      goToLegacyForm: 'Go to Legacy CoreDaemon form',
      goToRemoteCode: 'Go to registration code',
      remoteProgAria: 'Verifying remote Admin Dashboard registration',
      offlineProgAria: 'Preparing offline registration bundle',
      offlineCopyFailed: 'Copy failed: this browser refused clipboard access. The bundle text is now selected; copy it with Ctrl+C or Cmd+C.',
      showingLegacy: function (a, b) { return 'Showing ' + a + ' of ' + b + ' Legacy CoreDaemon hosts'; },
      legacySummary: function (tot, ev, pr) { return tot === 0 ? 'None onboarded' : tot + ' onboarded (' + ev + ' EVAL, ' + pr + ' PROD)'; },
      banners: {
        'control-plane': { tone: 'info', title: 'Control Plane topology selected', text: 'Admin Dashboard and User Management run on this server. Select local modules and register Legacy CoreDaemon hosts below.' },
        'standalone-node': { tone: 'info', title: 'Standalone Module Node selected (without Admin Dashboard)', text: 'Admin Dashboard is excluded on this host. Verify remote registration or export an offline bundle in section 4.' },
        'bdc-lock': { tone: 'info', title: 'Standalone Module Node selected (BigDataConnector workload)', text: 'BigDataConnector is chosen for this host. Review module placement in section 2 and complete registration in section 4.' },
        'offline-handoff': { tone: 'info', title: 'Offline registration handoff selected', text: 'Copy or export the signed registration bundle in section 4 and import it on the air-gapped Control Plane.' },
        loading: { tone: 'info', title: 'Verifying remote Control Plane registration', text: 'Checking HTTPS reachability to the Control Plane and validating the one-time node registration code.' },
        empty: { tone: 'info', title: 'No Legacy CoreDaemon hosts onboarded yet', text: 'Continue without Legacy CoreDaemon hosts, or register existing EVAL and PROD servers in section 3.' },
        error: { tone: 'refused', title: 'Remote Admin Dashboard unreachable', text: 'Registration is blocked because https://cp.plant.local:8443 did not respond. Try again or switch to Offline bundle.' },
        'code-missing': { tone: 'refused', title: 'Node registration code missing', text: 'Enter the one-time node registration code in section 4 before verifying remote registration.' },
        'copy-failed': { tone: 'unknown', title: 'Clipboard copy failed', text: 'Clipboard access was refused. Copy the selected registration bundle text in section 4 or export the file.' },
        'legacy-missing': { tone: 'refused', title: 'Legacy CoreDaemon details incomplete', text: 'Enter both a server name and an installation path or endpoint in section 3 before adding the host.' },
        'offline-exporting': { tone: 'info', title: 'Preparing offline registration bundle', text: 'Building the signed JSON registration bundle for air-gapped Control Plane Admin Dashboard import.' },
        'remote-verified': { tone: 'passed', title: 'Remote registration verified', text: 'Control Plane reachability and the one-time node registration code are verified. Save topology and continue below.' },
        'host-removed': { tone: 'info', title: 'Legacy CoreDaemon host marked removed', text: 'legacy-eval-01.plant.local is excluded from registration. Restore it in section 3 or save the updated topology.' },
        saving: { tone: 'info', title: 'Saving topology settings', text: 'Validating server role, local module placement, and registration settings.' },
        saved: { tone: 'passed', title: 'Topology saved', text: 'Server role, module placement, and registration settings are saved and ready for setup.' }
      }
    },
    de: {
      docTitle: 'Hummingbird Setup — Serverrolle & Multi-Server-Topologie',
      skipLink: 'Zur Serverrolle und Topologie springen',
      brandName: 'Hummingbird Setup',
      brandBy: 'powered by OPEN MIND',
      pageTitle: 'Serverrolle und Multi-Server-Topologie',
      pageLead: 'Legen Sie fest, ob dieser Server als Control Plane oder als eigenständiger Modul-Knoten ohne Admin Dashboard läuft, erzwingen Sie die BigDataConnector-Trennung, binden Sie vorhandene Legacy-CoreDaemon-Instanzen ein und richten Sie die Remote- oder Offline-Registrierung ein.',
      tryAgain: 'Erneut versuchen',
      roleHeading: '1. Serverrolle',
      roleSub: 'Legt fest, ob Admin Dashboard auf diesem Host ausgeführt wird',
      roleLegend: 'Serverrolle wählen',
      roleCpTitle: 'Control Plane',
      roleCpTag: 'Mit Admin Dashboard',
      roleCpDesc: 'Betreibt Admin Dashboard, User Management und das zentrale Inventar für diesen Standort sowie angeschlossene Modul-Knoten.',
      roleNodeTitle: 'Eigenständiger Modul-Knoten',
      roleNodeTag: 'Ohne Admin Dashboard',
      roleNodeDesc: 'Führt nur ausgewählte Arbeitsmodule (z. B. BigDataConnector oder CoreDaemon) aus und registriert sich bei einer entfernten Control Plane.',
      roleNoteCp: 'Admin Dashboard und User Management sind auf diesem Control-Plane-Host aktiviert.',
      roleNoteNode: 'Admin Dashboard wird auf diesem Host nicht installiert. Schließen Sie die Remote- oder Offline-Registrierung in Abschnitt 4 ab.',
      modulesHeading: '2. Lokale Module und Platzierungsregeln',
      modulesSub: 'BigDataConnector darf keinen Server mit Legacy CoreDaemon oder CoreDaemon v2 teilen',
      clearConflict: 'Konfliktmodul abwählen',
      descBdc: 'Dedizierter Analyse- und Datenerfassungsdienst. Kann nicht auf demselben Server wie Legacy CoreDaemon oder CoreDaemon v2 laufen.',
      descCdv2: 'Primäres Fertigungsdienst-Paket. Auf demselben Host nicht mit BigDataConnector kombinierbar.',
      descCdLegacy: 'Nativ installierter Legacy CoreDaemon auf diesem Rechner. Sperrt BigDataConnector, solange aktiv.',
      lockNoneTitle: 'Kein Platzierungskonflikt auf diesem Host',
      lockNoneText: 'BigDataConnector (BDC) und CoreDaemon-Dienste müssen auf getrennten Servern laufen. Die Wahl einer Option sperrt die unvereinbare Option automatisch.',
      lockBdcTitle: 'Anti-Co-Location-Sperre aktiv: CoreDaemon deaktiviert',
      lockBdcText: 'BigDataConnector (BDC) ist auf diesem Server gewählt, daher sind CoreDaemon v2 und Legacy CoreDaemon gesperrt. Betreiben Sie CoreDaemon auf einem separaten Host oder wählen Sie BDC ab.',
      lockCdTitle: 'Anti-Co-Location-Sperre aktiv: BigDataConnector deaktiviert',
      lockCdText: 'Ein CoreDaemon-Dienst ist auf diesem Server gewählt, daher ist BigDataConnector (BDC) gesperrt. Betreiben Sie BDC auf einem eigenen Modul-Knoten oder wählen Sie CoreDaemon ab.',
      selected: 'Ausgewählt',
      notSelected: 'Nicht ausgewählt',
      lockedOut: 'Gesperrt (Trennungspflicht)',
      legacyHeading: '3. Vorhandene Legacy-CoreDaemon-Server einbinden',
      legacySub: 'Vorhandene EVAL- und PROD-Legacy-CoreDaemon-Server im zentralen Inventar erfassen',
      legHostLabel: 'Host- oder Servername',
      legEnvLabel: 'Umgebung',
      legPathLabel: 'Installationspfad oder Endpunkt',
      legFootNote: 'Hinzugefügte Hosts erscheinen im Admin Dashboard und in System Sync, ohne laufende Dienste zu verändern.',
      legAddBtn: 'Legacy CoreDaemon hinzufügen',
      legEmptyTitle: 'Keine Legacy-CoreDaemon-Hosts eingebunden',
      legEmptyText: 'Tragen Sie oben einen vorhandenen EVAL- oder PROD-Legacy-CoreDaemon-Server ein, um ihn in die Standorttopologie aufzunehmen.',
      legMissing: 'Bitte geben Sie sowohl einen Servernamen als auch einen Pfad oder Endpunkt an.',
      colHost: 'Server',
      colEnv: 'Umgebung',
      colPath: 'Pfad / Endpunkt',
      colStatus: 'Status',
      colAction: 'Aktion',
      removeBtn: 'Entfernen',
      restoreBtn: 'Wiederherstellen',
      removedStatus: 'Entfernt',
      onboardedStatus: 'Bereit zur Registrierung',
      handoffHeading: '4. Entferntes Admin Dashboard und Offline-Registrierung',
      handoffSub: 'Eigenständigen Modul-Knoten mit der Control Plane verbinden oder Offline-Registrierungspaket exportieren',
      handoffSubCp: 'Auf einem Control-Plane-Host nicht erforderlich — Admin Dashboard läuft lokal',
      handoffCpNote: 'Wechseln Sie in Abschnitt 1 zum Eigenständigen Modul-Knoten, um eine entfernte Control Plane anzubinden oder ein Offline-Paket zu exportieren.',
      cpAdminVal: 'Lokal auf diesem Control-Plane-Host installiert',
      cpEnrollLabel: 'Registrierung entfernter Knoten',
      cpEnrollVal: 'Einmalige Knotencodes unter Admin Dashboard > Knoten ausstellen',
      cpOfflineLabel: 'Import für abgeschottete Knoten',
      cpOfflineVal: 'Signierte Pakete unter Admin Dashboard > Knoten > Offline-Import einlesen',
      cpAuditLabel: 'Lokaler Inventarumfang',
      cpAuditVal: 'Speichert Standorttopologie, lokale Module und eingebundene Legacy-CoreDaemon-Hosts',
      switchOffline: 'Zum Offline-Registrierungspaket wechseln',
      handoffModeLegend: 'Registrierungsart',
      modeRemote: 'Entferntes Admin Dashboard',
      modeOffline: 'Offline-Registrierungspaket',
      adminUrlLabel: 'HTTPS-URL der Control Plane',
      adminUrlHint: 'HTTPS-Endpunkt der Control Plane mit Admin Dashboard.',
      joinTokenLabel: 'Einmaliger Knoten-Registrierungscode',
      joinTokenHint: 'Kurzlebiger Registrierungscode aus dem Admin Dashboard der Control Plane.',
      remoteProgressText: 'Erreichbarkeit der Control Plane und Registrierungscode werden geprüft…',
      remoteIdleStatus: 'Noch nicht geprüft.',
      remoteVerifiedStatus: 'Control Plane erreichbar und Registrierungscode bestätigt.',
      remoteCodeMissingStatus: 'Geben Sie vor der Prüfung den einmaligen Knoten-Registrierungscode aus Admin Dashboard > Knoten ein.',
      remoteErrorStatus: 'https://cp.plant.local:8443 ist nicht erreichbar. Prüfen Sie die Netzwerkverbindung, prüfen Sie dann erneut oder wechseln Sie oben zum Offline-Registrierungspaket.',
      remoteVerifyBtn: 'Prüfen und Knoten registrieren',
      offlinePayloadLabel: 'Signiertes Knoten-Registrierungspaket',
      offlineHint: 'Übertragen Sie diese JSON-Datei auf die abgeschottete Control Plane und importieren Sie sie unter Admin Dashboard > Knoten > Offline-Import.',
      offlineProgressText: 'Signiertes Offline-Registrierungspaket wird erstellt…',
      offlineIdleStatus: 'Bereit zum Kopieren oder Exportieren für den Offline-Import im Admin Dashboard.',
      offlineCopied: 'Registrierungspaket in die Zwischenablage kopiert.',
      offlineExported: 'Offline-Registrierungspaket zur Übertragung bereit.',
      phHost: 'z. B. legacy-prod-02.plant.local',
      phPath: 'z. B. D:\\Hummingbird\\CoreDaemon',
      phToken: 'Aus Admin Dashboard > Knoten',
      copyBundle: 'Paket kopieren',
      exportBundle: 'Registrierungsdatei exportieren',
      summaryHeading: 'Topologie-Übersicht',
      sumRole: 'Serverrolle',
      sumAdmin: 'Admin Dashboard',
      sumModules: 'Lokale Module',
      sumColoc: 'BDC-Trennung',
      sumLegacy: 'Legacy-Hosts',
      sumHandoff: 'Registrierung',
      adminLocal: 'Lokal installiert',
      adminRemote: 'Nicht installiert (entfernte Control Plane)',
      colocOk: 'Erfüllt',
      colocLocked: 'Erzwungen (Trennungspflicht)',
      handoffLocal: 'Lokale Control Plane',
      handoffRemote: 'Entferntes Admin Dashboard',
      handoffOffline: 'Offline-Registrierungspaket',
      rulesHeading: 'Platzierungsprüfungen',
      ruleAdmin: 'Ein Admin Dashboard pro Standort',
      ruleBdc: 'BDC von CoreDaemon getrennt',
      ruleHandoff: 'Control-Plane-Übergabe bereit',
      passed: 'Bestanden',
      refused: 'Abgelehnt',
      handoffNotVerified: 'Nicht geprüft',
      handoffVerifying: 'Wird geprüft',
      validBadge: 'Gültig',
      blockedBadge: 'Prüfung nötig',
      unverifiedBadge: 'Prüfung ausstehend',
      verifyingBadge: 'Wird geprüft',
      footerNote: 'Die Topologie wird vor jedem Dienststart geprüft. Ein Wechsel der Serverrolle verändert keine vorhandenen Legacy-CoreDaemon-Server.',
      footerBlockedUnverified: 'Prüfen Sie die Remote-Registrierung oder wechseln Sie in Abschnitt 4 zum Offline-Registrierungspaket, bevor Sie speichern.',
      footerBlockedBusy: 'Warten Sie, bis die Prüfung der Remote-Registrierung abgeschlossen ist, bevor Sie speichern.',
      footerBlockedError: 'Speichern ist deaktiviert, solange die Remote-Registrierung nicht erreichbar ist. Beheben Sie die Verbindung in Abschnitt 4 oder nutzen Sie die Aktionen im Banner.',
      footerSaved: 'Topologie gespeichert. Serverrolle, Modulplatzierung und Registrierungseinstellungen sind bereit für das Setup.',
      saveProgressText: 'Topologie-Einstellungen werden gespeichert…',
      saveProgAria: 'Topologie-Einstellungen werden gespeichert',
      saveSectionAria: 'Topologie speichern',
      continueSetup: 'Topologie speichern und fortfahren',
      noneSelected: 'Keine ausgewählt',
      filterAll: 'Alle',
      onPage: 'Auf dieser Seite:',
      sectionsAria: 'Abschnitte auf dieser Seite',
      navRole: 'Serverrolle',
      navModules: 'Lokale Module',
      navLegacy: 'Legacy-CoreDaemon-Server einbinden',
      navHandoff: 'Registrierung',
      endLink: 'Seitenende',
      endH: 'Ende der Seite Serverrolle und Topologie',
      toTop: 'Zum Seitenanfang',
      nameCdLegacy: 'Legacy CoreDaemon (lokaler Host)',
      actChecks: 'Platzierungsprüfungen ansehen',
      modFilterLabel: 'Modulfilter',
      modFilterOpen: 'Auswählbar',
      modFilterLocked: 'Gesperrt',
      showingMods: function (a, b) { return a + ' von ' + b + ' Modulen angezeigt'; },
      legFilterLabel: 'Umgebungsfilter für Legacy CoreDaemon',
      goToOfflineBundle: 'Zum Offline-Paket',
      goToLegacyForm: 'Zum Legacy-CoreDaemon-Formular',
      goToRemoteCode: 'Zum Registrierungscode',
      remoteProgAria: 'Registrierung beim entfernten Admin Dashboard wird geprüft',
      offlineProgAria: 'Offline-Registrierungspaket wird erstellt',
      offlineCopyFailed: 'Kopieren fehlgeschlagen: Der Browser hat den Zugriff auf die Zwischenablage verweigert. Der Pakettext ist jetzt markiert; kopieren Sie ihn mit Strg+C oder Cmd+C.',
      showingLegacy: function (a, b) { return a + ' von ' + b + ' Legacy-CoreDaemon-Hosts angezeigt'; },
      legacySummary: function (tot, ev, pr) { return tot === 0 ? 'Keine eingebunden' : tot + ' eingebunden (' + ev + ' EVAL, ' + pr + ' PROD)'; },
      banners: {
        'control-plane': { tone: 'info', title: 'Control-Plane-Topologie ausgewählt', text: 'Admin Dashboard und User Management werden auf diesem Server installiert. Wählen Sie kompatible lokale Module und binden Sie vorhandene Legacy-CoreDaemon-Hosts ein.' },
        'standalone-node': { tone: 'info', title: 'Eigenständiger Modul-Knoten gewählt (ohne Admin Dashboard)', text: 'Admin Dashboard wird auf diesem Host nicht installiert. Prüfen Sie die Verbindung zum entfernten Admin Dashboard oder exportieren Sie in Abschnitt 4 ein Offline-Paket.' },
        'bdc-lock': { tone: 'info', title: 'Eigenständiger Modul-Knoten gewählt (BigDataConnector-Betrieb)', text: 'BigDataConnector ist für diesen Host gewählt. Prüfen Sie die Modulplatzierung in Abschnitt 2 und schließen Sie die Registrierung in Abschnitt 4 ab.' },
        'offline-handoff': { tone: 'info', title: 'Offline-Registrierungsübergabe ausgewählt', text: 'Kopieren oder exportieren Sie das signierte Registrierungspaket unten und importieren Sie es im Admin Dashboard der Control Plane.' },
        loading: { tone: 'info', title: 'Registrierung bei der entfernten Control Plane läuft', text: 'HTTPS-Erreichbarkeit und einmaliger Knoten-Registrierungscode werden geprüft.' },
        empty: { tone: 'info', title: 'Noch keine Legacy-CoreDaemon-Hosts eingebunden', text: 'Sie können ohne Legacy-CoreDaemon-Hosts fortfahren oder vorhandene EVAL- und PROD-Server in Abschnitt 3 erfassen.' },
        error: { tone: 'refused', title: 'Entferntes Admin Dashboard nicht erreichbar', text: 'Die Registrierung ist blockiert, weil https://cp.plant.local:8443 nicht geantwortet hat. Wählen Sie Erneut versuchen oder wechseln Sie zum Offline-Registrierungspaket.' },
        'code-missing': { tone: 'refused', title: 'Knoten-Registrierungscode fehlt', text: 'Geben Sie in Abschnitt 4 den einmaligen Knoten-Registrierungscode ein, bevor Sie die Remote-Registrierung prüfen.' },
        'copy-failed': { tone: 'unknown', title: 'Kopieren fehlgeschlagen', text: 'Der Zugriff auf die Zwischenablage wurde verweigert. Kopieren Sie den markierten Pakettext in Abschnitt 4 oder exportieren Sie die Datei.' },
        'legacy-missing': { tone: 'refused', title: 'Angaben für Legacy CoreDaemon unvollständig', text: 'Geben Sie in Abschnitt 3 sowohl einen Servernamen als auch einen Installationspfad oder Endpunkt ein, bevor Sie den Host hinzufügen.' },
        'offline-exporting': { tone: 'info', title: 'Offline-Registrierungspaket wird erstellt', text: 'Das signierte JSON-Paket für den Offline-Import im Admin Dashboard wird vorbereitet.' },
        'remote-verified': { tone: 'passed', title: 'Remote-Registrierung bestätigt', text: 'Erreichbarkeit der Control Plane und der einmalige Knoten-Registrierungscode sind bestätigt. Speichern Sie die Topologie unten.' },
        'host-removed': { tone: 'info', title: 'Legacy-CoreDaemon-Host als entfernt markiert', text: 'legacy-eval-01.plant.local ist von der Registrierung ausgenommen. Stellen Sie den Host in Abschnitt 3 wieder her oder speichern Sie die Topologie.' },
        saving: { tone: 'info', title: 'Topologie-Einstellungen werden gespeichert', text: 'Serverrolle, lokale Modulplatzierung und Registrierungseinstellungen werden geprüft und gesichert.' },
        saved: { tone: 'passed', title: 'Topologie gespeichert', text: 'Serverrolle, Modulplatzierung und Registrierungseinstellungen wurden gespeichert und sind bereit für das Setup.' }
      }
    }
  };

  var T = STR[lang];
  document.title = T.docTitle;
  var i18nNodes = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < i18nNodes.length; i++) {
    var k = i18nNodes[i].getAttribute('data-i18n');
    if (T[k]) i18nNodes[i].textContent = T[k];
  }
  var phNodes = document.querySelectorAll('[data-i18n-ph]');
  for (var pi = 0; pi < phNodes.length; pi++) {
    var pk = phNodes[pi].getAttribute('data-i18n-ph');
    if (T[pk]) phNodes[pi].setAttribute('placeholder', T[pk]);
  }

  var DEFAULT_LEGACY_HOSTS = [
    { id: '1', host: 'legacy-eval-01.plant.local', env: 'EVAL', path: 'D:\\Hummingbird\\CoreDaemon-Eval' },
    { id: '2', host: 'legacy-prod-01.plant.local', env: 'PROD', path: 'D:\\Hummingbird\\CoreDaemon-Prod' }
  ];

  var state = {
    role: 'control-plane',
    bdc: false,
    cdv2: true,
    cdlegacy: false,
    handoff: 'remote',
    remoteVerified: false,
    remoteError: false,
    remoteCodeMissing: false,
    busy: false,
    legacyMissing: false,
    copyFailedScene: false,
    legacyFilter: 'ALL',
    modFilter: 'ALL',
    legacyHosts: DEFAULT_LEGACY_HOSTS.map(function (h) { return { id: h.id, host: h.host, env: h.env, path: h.path }; })
  };

  if (scene === 'standalone-node') {
    state.role = 'standalone-node';
    state.bdc = false;
    state.cdv2 = true;
  } else if (scene === 'bdc-lock') {
    state.role = 'standalone-node';
    state.bdc = true;
    state.cdv2 = false;
    state.cdlegacy = false;
  } else if (scene === 'offline-handoff') {
    state.role = 'standalone-node';
    state.bdc = true;
    state.cdv2 = false;
    state.handoff = 'offline';
  } else if (scene === 'loading') {
    state.role = 'standalone-node';
    state.bdc = true;
    state.cdv2 = false;
    state.handoff = 'remote';
    state.busy = true;
  } else if (scene === 'empty') {
    state.legacyHosts = [];
  } else if (scene === 'error') {
    state.role = 'standalone-node';
    state.bdc = true;
    state.cdv2 = false;
    state.handoff = 'remote';
    state.remoteError = true;
  } else if (scene === 'code-missing') {
    state.role = 'standalone-node';
    state.bdc = false;
    state.cdv2 = true;
    state.handoff = 'remote';
    state.remoteCodeMissing = true;
  } else if (scene === 'copy-failed') {
    state.role = 'standalone-node';
    state.bdc = true;
    state.cdv2 = false;
    state.handoff = 'offline';
    state.copyFailedScene = true;
  } else if (scene === 'legacy-missing') {
    state.legacyMissing = true;
  } else if (scene === 'offline-exporting') {
    state.role = 'standalone-node';
    state.bdc = true;
    state.cdv2 = false;
    state.handoff = 'offline';
  } else if (scene === 'remote-verified') {
    state.role = 'standalone-node';
    state.bdc = false;
    state.cdv2 = true;
    state.handoff = 'remote';
    state.remoteVerified = true;
  } else if (scene === 'host-removed') {
    state.legacyHosts[0].removed = true;
  } else if (scene === 'saving') {
    state.role = 'control-plane';
  } else if (scene === 'saved') {
    state.role = 'control-plane';
  }

  // Every status icon is one svg holding one path: the outline shape and its inner mark
  // in one outline, so the icon is always the same size. A state change rewrites only the
  // path data; no icon part appears or disappears.
  var SHAPES = {
    passed: 'M8 1.5a6.5 6.5 0 1 1 0 13a6.5 6.5 0 1 1 0-13zM5.2 8.2l1.9 1.9 3.7-4',
    refused: 'M5.2 1.5H10.8L14.5 5.2V10.8L10.8 14.5H5.2L1.5 10.8V5.2ZM5.8 5.8l4.4 4.4M10.2 5.8l-4.4 4.4',
    unknown: 'M8 1.5L14.5 8L8 14.5L1.5 8ZM6.6 6.4a1.5 1.5 0 1 1 2 1.4c-.5.2-.6.5-.6 1M8 11.2v.1',
    notrun: 'M8 1.5a6.5 6.5 0 1 1 0 13a6.5 6.5 0 1 1 0-13z',
    info: 'M8 1.5a6.5 6.5 0 1 1 0 13a6.5 6.5 0 1 1 0-13zM8 7v4M8 4.6v.1'
  };
  var SVGNS = 'http://www.w3.org/2000/svg';
  function setIcon(svg, key) {
    var d = SHAPES[key] || SHAPES.notrun;
    var path = svg.querySelector('path');
    if (!path || svg.childNodes.length !== 1) {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      path = document.createElementNS(SVGNS, 'path');
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'currentColor');
      path.setAttribute('stroke-width', '1.5');
      path.setAttribute('stroke-linecap', 'round');
      path.setAttribute('stroke-linejoin', 'round');
      svg.appendChild(path);
    }
    path.setAttribute('d', d);
    if (key === 'notrun') path.setAttribute('stroke-dasharray', '2.5 2.2'); else path.removeAttribute('stroke-dasharray');
  }
  function setBadge(el, stateKey, label) {
    el.setAttribute('data-state', stateKey);
    var svg = el.querySelector('svg');
    var span = el.querySelector('span');
    if (!svg || !span || el.children.length !== 2) {
      el.innerHTML = '<svg aria-hidden="true" viewBox="0 0 16 16"></svg><span></span>';
      svg = el.querySelector('svg');
      span = el.querySelector('span');
    }
    setIcon(svg, stateKey);
    span.textContent = label;
  }

  // Hidden copies of every text variant share one grid cell with the live text,
  // so the cell is always as tall and wide as its longest variant.
  function fillStack(stack, liveNode, variants) {
    var old = stack.querySelectorAll(':scope > [data-on="false"]');
    for (var g = 0; g < old.length; g++) stack.removeChild(old[g]);
    for (var v = 0; v < variants.length; v++) {
      var ghost = liveNode.cloneNode(true);
      ghost.removeAttribute('id');
      var ids = ghost.querySelectorAll('[id]');
      for (var q = 0; q < ids.length; q++) ids[q].removeAttribute('id');
      ghost.setAttribute('data-on', 'false');
      ghost.setAttribute('aria-hidden', 'true');
      variants[v](ghost);
      stack.appendChild(ghost);
    }
  }
  function textVariant(text) {
    return function (node) { node.textContent = text; };
  }

  var headerBadge = document.getElementById('mt-header-badge');
  var banner = document.getElementById('mt-banner');
  var bannerTitle = document.getElementById('mt-banner-title');
  var bannerText = document.getElementById('mt-banner-text');
  var bannerRetry = document.getElementById('mt-banner-retry');
  var bannerOffline = document.getElementById('mt-banner-offline');
  var cpCard = document.getElementById('mt-role-cp-card');
  var nodeCard = document.getElementById('mt-role-node-card');
  var roleCpState = document.getElementById('mt-role-cp-state');
  var roleNodeState = document.getElementById('mt-role-node-state');
  var roleNoteText = document.getElementById('mt-role-note-text');
  var chkBdc = document.getElementById('mt-chk-bdc');
  var chkCdv2 = document.getElementById('mt-chk-cdv2');
  var chkCdLegacy = document.getElementById('mt-chk-cdlegacy');
  var rowBdc = document.getElementById('mt-row-bdc');
  var rowCdv2 = document.getElementById('mt-row-cdv2');
  var rowCdLegacy = document.getElementById('mt-row-cdlegacy');
  var badgeBdc = document.getElementById('mt-badge-bdc');
  var badgeCdv2 = document.getElementById('mt-badge-cdv2');
  var badgeCdLegacy = document.getElementById('mt-badge-cdlegacy');
  var lockBanner = document.getElementById('mt-lock-banner');
  var lockTitle = document.getElementById('mt-lock-title');
  var lockText = document.getElementById('mt-lock-text');
  var lockClear = document.getElementById('mt-lock-clear');
  var handoffSub = document.getElementById('mt-handoff-sub');
  var handoffCpNote = document.getElementById('mt-handoff-cp-note');
  var handoffNodeBody = document.getElementById('mt-handoff-node-body');
  var remotePanel = document.getElementById('mt-remote-panel');
  var offlinePanel = document.getElementById('mt-offline-panel');
  var remoteProgress = document.getElementById('mt-remote-progress');
  var remoteStatus = document.getElementById('mt-remote-status');
  var offlineStatus = document.getElementById('mt-offline-status');
  var payloadEl = document.getElementById('mt-offline-payload');
  var exportBusy = scene === 'offline-exporting';
  var offlineTimerOn = false;
  var remoteTimerOn = false;

  // Status lines carry an icon shape and a word, never colour alone.
  function setStatusLine(line, iconEl, textEl, tone, text) {
    if (tone) line.setAttribute('data-tone', tone); else line.removeAttribute('data-tone');
    setIcon(iconEl, tone === 'refused' ? 'refused' : (tone === 'passed' ? 'passed' : (tone === 'unknown' ? 'unknown' : (tone === 'notrun' ? 'notrun' : 'info'))));
    textEl.textContent = text;
  }
  function setRemoteStatus(tone, text) {
    setStatusLine(remoteStatus, document.getElementById('mt-remote-status-icon'), document.getElementById('mt-remote-status-text'), tone, text);
  }
  var handoffSection = document.getElementById('mt-handoff-section');
  var legTbody = document.getElementById('mt-leg-tbody');
  var legEmpty = document.getElementById('mt-leg-empty');
  var legTableWrap = document.getElementById('mt-leg-table-wrap');
  var legCount = document.getElementById('mt-leg-count');
  var legFilterBtns = document.querySelectorAll('[data-leg-filter]');
  var modFilterBtns = document.querySelectorAll('[data-mod-filter]');
  var modCount = document.getElementById('mt-mod-count');
  var bannerIcon = document.getElementById('mt-banner-icon');
  var lockIcon = document.getElementById('mt-lock-icon');
  var lockAction = document.getElementById('mt-lock-action');
  var lockActive = false;
  var saveBusy = scene === 'saving';
  var saveTimerOn = false;
  var bannerKey = 'control-plane';

  // Labels set from script (aria names and stable stacked copies).
  document.getElementById('mt-sections').setAttribute('aria-label', T.sectionsAria);
  document.querySelector('#mt-remote-progress [role="progressbar"]').setAttribute('aria-label', T.remoteProgAria);
  document.querySelector('#mt-offline-progress [role="progressbar"]').setAttribute('aria-label', T.offlineProgAria);
  document.querySelector('#mt-save-progress [role="progressbar"]').setAttribute('aria-label', T.saveProgAria);

  function buildFormDetail() {
    var mods = [];
    if (state.cdv2) mods.push('coredaemon-v2');
    if (state.bdc) mods.push('bdc');
    var adminUrlEl = document.getElementById('mt-admin-url');
    var tokenEl = document.getElementById('mt-join-token');
    return {
      role: state.role,
      modules: mods,
      existingCoreDaemonOnHost: !!state.cdlegacy,
      handoffMethod: state.handoff,
      remoteAdminUrl: adminUrlEl ? adminUrlEl.value.trim() : '',
      registrationCode: tokenEl ? tokenEl.value.trim() : '',
      legacyHosts: state.legacyHosts.filter(function (x) { return !x.removed; }).map(function (x) {
        return { id: x.id, host: x.host, env: x.env, path: x.path };
      })
    };
  }

  function emitHook(name, extra) {
    var detail = buildFormDetail();
    if (extra) {
      for (var ek in extra) {
        if (Object.prototype.hasOwnProperty.call(extra, ek)) detail[ek] = extra[ek];
      }
    }
    document.dispatchEvent(new CustomEvent(name, { detail: detail }));
  }

  // Tags, banner, lock, role note, and summary values keep the size of their longest variant.
  function stackTexts(id, texts) {
    var stackEl = document.getElementById(id + '-stack');
    var liveEl = document.getElementById(id);
    if (stackEl && liveEl) fillStack(stackEl, liveEl, texts.map(textVariant));
  }
  var bannerTitles = [], bannerTexts = [];
  for (var bk in T.banners) {
    if (Object.prototype.hasOwnProperty.call(T.banners, bk)) {
      bannerTitles.push(T.banners[bk].title);
      bannerTexts.push(T.banners[bk].text);
    }
  }
  stackTexts('mt-banner-title', bannerTitles);
  stackTexts('mt-banner-text', bannerTexts);
  stackTexts('mt-banner-action', [T.tryAgain, T.actChecks, T.goToOfflineBundle, T.goToLegacyForm, T.goToRemoteCode]);
  stackTexts('mt-lock-title', [T.lockNoneTitle, T.lockBdcTitle, T.lockCdTitle]);
  stackTexts('mt-lock-text', [T.lockNoneText, T.lockBdcText, T.lockCdText]);
  stackTexts('mt-lock-action', [T.clearConflict, T.actChecks]);
  stackTexts('mt-role-cp-state', [T.selected, T.notSelected]);
  stackTexts('mt-role-node-state', [T.selected, T.notSelected]);
  stackTexts('mt-role-note-text', [T.roleNoteCp, T.roleNoteNode]);
  stackTexts('mt-handoff-sub', [T.handoffSub, T.handoffSubCp]);
  stackTexts('mt-remote-status-text', [T.remoteIdleStatus, T.remoteVerifiedStatus, T.remoteCodeMissingStatus, T.remoteErrorStatus]);
  stackTexts('mt-offline-status-text', [T.offlineIdleStatus, T.offlineCopied, T.offlineExported, T.offlineCopyFailed]);
  stackTexts('mt-sum-role', [T.roleCpTitle, T.roleNodeTitle]);
  stackTexts('mt-sum-admin', [T.adminLocal, T.adminRemote]);
  stackTexts('mt-sum-modules', ['BigDataConnector', 'CoreDaemon v2', 'CoreDaemon v2, Legacy CoreDaemon', T.noneSelected]);
  stackTexts('mt-sum-coloc', [T.colocLocked, T.colocOk]);
  stackTexts('mt-sum-legacy', [T.legacySummary(2, 1, 1), T.legacySummary(0, 0, 0)]);
  stackTexts('mt-sum-handoff', [T.handoffLocal, T.handoffRemote, T.handoffOffline]);
  stackTexts('mt-footer-note-text', [T.footerNote, T.footerBlockedUnverified, T.footerBlockedBusy, T.footerBlockedError, T.footerSaved]);

  var adminUrlInput = document.getElementById('mt-admin-url');
  var joinTokenInput = document.getElementById('mt-join-token');
  if (scene === 'code-missing' && joinTokenInput) {
    joinTokenInput.value = '';
  }

  function renderBanner(key) {
    var b = T.banners[key] || T.banners['control-plane'];
    bannerKey = T.banners[key] ? key : 'control-plane';
    banner.setAttribute('data-tone', b.tone);
    setIcon(bannerIcon, b.tone);
    bannerTitle.textContent = b.title;
    bannerText.textContent = b.text;
    var isErr = bannerKey === 'error';
    var isCopyFail = bannerKey === 'copy-failed';
    var isLegMiss = bannerKey === 'legacy-missing';
    var isCodeMiss = bannerKey === 'code-missing';
    var actionText = isCopyFail ? T.goToOfflineBundle : (isLegMiss ? T.goToLegacyForm : (isCodeMiss ? T.goToRemoteCode : (isErr ? T.tryAgain : T.actChecks)));
    document.getElementById('mt-banner-action').textContent = actionText;
    bannerRetry.setAttribute('data-on', 'true');
    bannerRetry.setAttribute('aria-hidden', 'false');
    bannerRetry.disabled = false;
    bannerRetry.tabIndex = 0;
    bannerRetry.setAttribute('aria-describedby', 'mt-banner-text');
    bannerOffline.setAttribute('data-on', isErr ? 'true' : 'false');
    bannerOffline.setAttribute('aria-hidden', isErr ? 'false' : 'true');
    bannerOffline.disabled = !isErr;
    bannerOffline.tabIndex = isErr ? 0 : -1;
  }

  function setMeter(slot, pctValue) {
    var n = Math.max(0, Math.min(100, Math.round(pctValue)));
    var track = slot.querySelector('[role="progressbar"]');
    var phase = slot.querySelector('.hs-meter__phase').textContent;
    track.setAttribute('aria-valuenow', String(n));
    track.setAttribute('aria-valuetext', n + ' %, ' + phase);
    slot.querySelector('.hs-meter__fill').style.setProperty('--hs-pct', String(n));
    slot.querySelector('.hs-meter__pct').textContent = n + ' %';
  }
  // Runs a slot's meter from 0 to 100 % in steps, then calls done.
  function runMeter(slot, ms, done) {
    var n = 0;
    var stepMs = Math.max(40, Math.round(ms / 10));
    setMeter(slot, 0);
    var timer = setInterval(function () {
      n += 10;
      setMeter(slot, n);
      if (n >= 100) { clearInterval(timer); done(); }
    }, stepMs);
  }

  function renderAll() {
    var isCp = state.role === 'control-plane';
    cpCard.setAttribute('data-selected', isCp ? 'true' : 'false');
    nodeCard.setAttribute('data-selected', !isCp ? 'true' : 'false');
    cpCard.querySelector('input').checked = isCp;
    nodeCard.querySelector('input').checked = !isCp;
    roleCpState.textContent = isCp ? T.selected : T.notSelected;
    roleCpState.classList.toggle('hs-tag--plan', isCp);
    roleNodeState.textContent = !isCp ? T.selected : T.notSelected;
    roleNodeState.classList.toggle('hs-tag--plan', !isCp);
    roleNoteText.textContent = isCp ? T.roleNoteCp : T.roleNoteNode;

    var cdSelected = state.cdv2 || state.cdlegacy;
    var bdcLocked = cdSelected && !state.bdc;
    var cdLocked = state.bdc;

    chkBdc.checked = state.bdc;
    chkCdv2.checked = state.cdv2;
    chkCdLegacy.checked = state.cdlegacy;
    chkBdc.disabled = bdcLocked;
    chkCdv2.disabled = cdLocked;
    chkCdLegacy.disabled = cdLocked;

    rowBdc.setAttribute('data-locked', bdcLocked ? 'true' : 'false');
    rowCdv2.setAttribute('data-locked', cdLocked ? 'true' : 'false');
    rowCdLegacy.setAttribute('data-locked', cdLocked ? 'true' : 'false');

    setBadge(badgeBdc, state.bdc ? 'passed' : (bdcLocked ? 'refused' : 'notrun'), state.bdc ? T.selected : (bdcLocked ? T.lockedOut : T.notSelected));
    setBadge(badgeCdv2, state.cdv2 ? 'passed' : (cdLocked ? 'refused' : 'notrun'), state.cdv2 ? T.selected : (cdLocked ? T.lockedOut : T.notSelected));
    setBadge(badgeCdLegacy, state.cdlegacy ? 'passed' : (cdLocked ? 'refused' : 'notrun'), state.cdlegacy ? T.selected : (cdLocked ? T.lockedOut : T.notSelected));

    lockActive = state.bdc || cdSelected;
    lockBanner.setAttribute('data-tone', lockActive ? 'unknown' : 'info');
    setIcon(lockIcon, lockActive ? 'unknown' : 'info');
    lockTitle.textContent = state.bdc ? T.lockBdcTitle : (cdSelected ? T.lockCdTitle : T.lockNoneTitle);
    lockText.textContent = state.bdc ? T.lockBdcText : (cdSelected ? T.lockCdText : T.lockNoneText);
    lockAction.textContent = lockActive ? T.clearConflict : T.actChecks;

    renderModFilter(bdcLocked, cdLocked);

    handoffSub.textContent = isCp ? T.handoffSubCp : T.handoffSub;
    handoffCpNote.setAttribute('data-on', isCp ? 'true' : 'false');
    handoffCpNote.inert = !isCp;
    if (isCp) handoffCpNote.removeAttribute('aria-hidden'); else handoffCpNote.setAttribute('aria-hidden', 'true');
    handoffNodeBody.setAttribute('data-on', isCp ? 'false' : 'true');
    handoffNodeBody.inert = isCp;
    if (isCp) handoffNodeBody.setAttribute('aria-hidden', 'true'); else handoffNodeBody.removeAttribute('aria-hidden');

    var handoffRadios = document.querySelectorAll('input[name="handoffMode"]');
    for (var r = 0; r < handoffRadios.length; r++) {
      handoffRadios[r].checked = handoffRadios[r].value === state.handoff;
    }
    var remoteOn = state.handoff === 'remote';
    remotePanel.setAttribute('data-on', remoteOn ? 'true' : 'false');
    remotePanel.inert = !remoteOn;
    if (remoteOn) remotePanel.removeAttribute('aria-hidden'); else remotePanel.setAttribute('aria-hidden', 'true');
    offlinePanel.setAttribute('data-on', remoteOn ? 'false' : 'true');
    offlinePanel.inert = remoteOn;
    if (remoteOn) offlinePanel.setAttribute('aria-hidden', 'true'); else offlinePanel.removeAttribute('aria-hidden');

    var remoteCtl = remotePanel.querySelectorAll('input, button');
    for (var rc = 0; rc < remoteCtl.length; rc++) {
      remoteCtl[rc].disabled = !remoteOn || (remoteCtl[rc].id === 'mt-remote-verify' && state.busy);
    }
    var offlineCtl = offlinePanel.querySelectorAll('button');
    for (var oc = 0; oc < offlineCtl.length; oc++) {
      offlineCtl[oc].disabled = remoteOn || (offlineCtl[oc].id === 'mt-offline-export' && exportBusy);
    }

    handoffSection.setAttribute('aria-busy', (state.busy || exportBusy) ? 'true' : 'false');
    remoteProgress.setAttribute('data-on', state.busy ? 'true' : 'false');
    remoteStatus.setAttribute('data-on', state.busy ? 'false' : 'true');
    if (state.busy && !remoteTimerOn) setMeter(remoteProgress, 60);
    if (state.remoteError) {
      setRemoteStatus('refused', T.remoteErrorStatus);
    } else if (state.remoteCodeMissing) {
      setRemoteStatus('refused', T.remoteCodeMissingStatus);
    } else if (state.remoteVerified) {
      setRemoteStatus('passed', T.remoteVerifiedStatus);
    } else {
      setRemoteStatus('notrun', T.remoteIdleStatus);
    }

    var offlineProg = document.getElementById('mt-offline-progress');
    offlineProg.setAttribute('data-on', exportBusy ? 'true' : 'false');
    offlineStatus.setAttribute('data-on', exportBusy ? 'false' : 'true');
    if (exportBusy && !offlineTimerOn) setMeter(offlineProg, 55);
    if (state.copyFailedScene) setOfflineStatus('unknown', T.offlineCopyFailed);

    document.getElementById('mt-leg-msg').setAttribute('data-on', state.legacyMissing ? 'true' : 'false');
    document.getElementById('mt-leg-note').setAttribute('data-on', state.legacyMissing ? 'false' : 'true');

    renderLegacy();

    // Update topology summary
    document.getElementById('mt-sum-role').textContent = isCp ? T.roleCpTitle : T.roleNodeTitle;
    document.getElementById('mt-sum-admin').textContent = isCp ? T.adminLocal : T.adminRemote;
    var mods = [];
    if (state.bdc) mods.push('BigDataConnector');
    if (state.cdv2) mods.push('CoreDaemon v2');
    if (state.cdlegacy) mods.push('Legacy CoreDaemon');
    document.getElementById('mt-sum-modules').textContent = mods.length ? mods.join(', ') : T.noneSelected;
    document.getElementById('mt-sum-coloc').textContent = (state.bdc || cdSelected) ? T.colocLocked : T.colocOk;

    var activeHosts = state.legacyHosts.filter(function (x) { return !x.removed; });
    var evCount = activeHosts.filter(function (x) { return x.env === 'EVAL'; }).length;
    var prCount = activeHosts.filter(function (x) { return x.env === 'PROD'; }).length;
    document.getElementById('mt-sum-legacy').textContent = T.legacySummary(activeHosts.length, evCount, prCount);
    document.getElementById('mt-sum-handoff').textContent = isCp ? T.handoffLocal : (state.handoff === 'remote' ? T.handoffRemote : T.handoffOffline);

    // Control Plane handoff readiness:
    // - Control Plane or Standalone Node with Offline bundle -> passed (ready)
    // - Standalone Node with Remote Admin Dashboard:
    //   - remoteError -> refused
    //   - busy -> unknown ("Verifying")
    //   - remoteVerified -> passed
    //   - otherwise -> notrun ("Not verified")
    var handoffState = 'passed';
    var handoffLabel = T.passed;
    var sumState = 'passed';
    var sumLabel = T.validBadge;
    var canSave = true;
    var footerText = T.footerNote;
    if (!isCp && state.handoff === 'remote') {
      if (state.remoteError) {
        handoffState = 'refused';
        handoffLabel = T.refused;
        sumState = 'refused';
        sumLabel = T.blockedBadge;
        canSave = false;
        footerText = T.footerBlockedError;
      } else if (state.remoteCodeMissing) {
        handoffState = 'refused';
        handoffLabel = T.refused;
        sumState = 'refused';
        sumLabel = T.blockedBadge;
        canSave = false;
        footerText = T.footerBlockedUnverified;
      } else if (state.busy) {
        handoffState = 'unknown';
        handoffLabel = T.handoffVerifying;
        sumState = 'unknown';
        sumLabel = T.verifyingBadge;
        canSave = false;
        footerText = T.footerBlockedBusy;
      } else if (!state.remoteVerified) {
        handoffState = 'notrun';
        handoffLabel = T.handoffNotVerified;
        sumState = 'unknown';
        sumLabel = T.unverifiedBadge;
        canSave = false;
        footerText = T.footerBlockedUnverified;
      }
    }

    // Header role badge tone follows the same readiness rule as the Topology summary badge.
    headerBadge.setAttribute('data-state', sumState);
    setIcon(headerBadge.querySelector('svg'), sumState);
    document.getElementById('mt-header-badge-text').textContent = isCp ? T.roleCpTitle : T.roleNodeTitle;

    setBadge(document.getElementById('mt-chk-rule-admin'), 'passed', T.passed);
    setBadge(document.getElementById('mt-chk-rule-bdc'), 'passed', T.passed);
    setBadge(document.getElementById('mt-chk-rule-handoff'), handoffState, handoffLabel);
    setBadge(document.getElementById('mt-sum-badge'), sumState, sumLabel);

    var saveBtn = document.getElementById('mt-continue');
    var footerNote = document.getElementById('mt-footer-note');
    var footerNoteText = document.getElementById('mt-footer-note-text');
    var saveProgress = document.getElementById('mt-save-progress');
    var saveSection = document.getElementById('mt-save-section');
    if (saveSection) {
      saveSection.setAttribute('aria-label', T.saveSectionAria);
      saveSection.setAttribute('aria-busy', saveBusy ? 'true' : 'false');
    }
    if (saveBtn) {
      saveBtn.disabled = !canSave || saveBusy;
    }
    if (footerNote) {
      footerNote.setAttribute('data-on', saveBusy ? 'false' : 'true');
    }
    if (saveProgress) {
      saveProgress.setAttribute('data-on', saveBusy ? 'true' : 'false');
      if (saveBusy && !saveTimerOn) setMeter(saveProgress, 65);
    }
    if (footerNoteText) {
      footerNoteText.textContent = bannerKey === 'saved' ? T.footerSaved : footerText;
    }
  }

  // Module filter: rows stay in place; a filtered-out row gets the tinted surface, never
  // removed or faded, so choosing a filter moves nothing on the page.
  function renderModFilter(bdcLocked, cdLocked) {
    var rows = [{ el: rowBdc, locked: bdcLocked }, { el: rowCdv2, locked: cdLocked }, { el: rowCdLegacy, locked: cdLocked }];
    var open = rows.filter(function (r) { return !r.locked; }).length;
    var counts = { ALL: rows.length, OPEN: open, LOCKED: rows.length - open };
    var labels = { ALL: T.filterAll, OPEN: T.modFilterOpen, LOCKED: T.modFilterLocked };
    for (var i = 0; i < modFilterBtns.length; i++) {
      var f = modFilterBtns[i].getAttribute('data-mod-filter');
      var lblEl = document.querySelector('[data-mod-label="' + f + '"]');
      if (lblEl) lblEl.textContent = labels[f] + ' (' + counts[f] + ')';
      modFilterBtns[i].checked = f === state.modFilter;
    }
    var shown = 0;
    for (var r = 0; r < rows.length; r++) {
      var match = state.modFilter === 'ALL' || (state.modFilter === 'OPEN' ? !rows[r].locked : rows[r].locked);
      rows[r].el.setAttribute('data-match', match ? 'true' : 'false');
      if (match) shown++;
    }
    modCount.textContent = T.showingMods(shown, rows.length);
  }

  function renderLegacy() {
    var active = state.legacyHosts.filter(function (x) { return !x.removed; });
    var counts = {
      ALL: active.length,
      EVAL: active.filter(function (x) { return x.env === 'EVAL'; }).length,
      PROD: active.filter(function (x) { return x.env === 'PROD'; }).length
    };
    for (var i = 0; i < legFilterBtns.length; i++) {
      var f = legFilterBtns[i].getAttribute('data-leg-filter');
      var lbl = f === 'ALL' ? T.filterAll : f;
      document.querySelector('[data-leg-label="' + f + '"]').textContent = lbl + ' (' + counts[f] + ')';
      legFilterBtns[i].checked = f === state.legacyFilter;
    }
    var matches = function (x) { return !x.removed && (state.legacyFilter === 'ALL' || x.env === state.legacyFilter); };
    var shownCount = state.legacyHosts.filter(matches).length;
    legCount.textContent = T.showingLegacy(shownCount, active.length);
    // Both parts stay in one grid cell; only visibility changes, so the region keeps one height.
    var hasHosts = state.legacyHosts.length > 0;
    legEmpty.setAttribute('data-on', hasHosts ? 'false' : 'true');
    legEmpty.inert = hasHosts;
    if (hasHosts) legEmpty.setAttribute('aria-hidden', 'true'); else legEmpty.removeAttribute('aria-hidden');
    legTableWrap.setAttribute('data-on', hasHosts ? 'true' : 'false');
    legTableWrap.inert = !hasHosts;
    if (hasHosts) legTableWrap.removeAttribute('aria-hidden'); else legTableWrap.setAttribute('aria-hidden', 'true');

    // Every host keeps its row; filtered-out or removed rows stay in place, so section 4 never shifts.
    // When empty, #mt-leg-tbody stays empty so the product never reads placeholder rows as real hosts.
    legTbody.innerHTML = '';
    for (var j = 0; j < state.legacyHosts.length; j++) {
      var item = state.legacyHosts[j];
      var tr = document.createElement('tr');
      tr.setAttribute('data-match', matches(item) ? 'true' : 'false');
      var badgeState = item.removed ? 'notrun' : 'passed';
      var badgeText = item.removed ? T.removedStatus : T.onboardedStatus;
      tr.innerHTML =
        '<td class="mt-mono-cell"></td>' +
        '<td><span class="hs-tag"></span></td>' +
        '<td class="mt-mono-cell"></td>' +
        '<td><span class="hs-badge" data-state="' + badgeState + '"><svg aria-hidden="true" viewBox="0 0 16 16"></svg><span></span></span></td>' +
        '<td><button type="button" class="hs-btn"></button></td>';
      var cells = tr.children;
      var heads = [T.colHost, T.colEnv, T.colPath, T.colStatus, T.colAction];
      for (var c = 0; c < cells.length; c++) cells[c].setAttribute('data-label', heads[c]);
      cells[0].textContent = item.host;
      cells[1].firstChild.textContent = item.env;
      cells[2].textContent = item.path;
      setIcon(cells[3].querySelector('svg'), badgeState);
      cells[3].querySelector('span > span').textContent = badgeText;
      cells[4].firstChild.textContent = item.removed ? T.restoreBtn : T.removeBtn;
      cells[4].firstChild.setAttribute('data-remove-id', item.id);
      legTbody.appendChild(tr);
    }
    if (hasHosts) {
      var rmBtns = legTbody.querySelectorAll('[data-remove-id]');
      for (var m = 0; m < rmBtns.length; m++) {
        rmBtns[m].addEventListener('click', function () {
          var id = this.getAttribute('data-remove-id');
          var toggled = null;
          for (var u = 0; u < state.legacyHosts.length; u++) {
            if (state.legacyHosts[u].id === id) {
              state.legacyHosts[u].removed = !state.legacyHosts[u].removed;
              toggled = state.legacyHosts[u];
            }
          }
          renderAll();
          if (toggled) {
            emitHook(toggled.removed ? 'topology:remove-legacy' : 'topology:restore-legacy', { hostId: id, host: toggled });
          }
        });
      }
    }
  }

  renderBanner(scene);
  renderAll();

  var roleInputs = document.querySelectorAll('input[name="serverRole"]');
  for (var ri = 0; ri < roleInputs.length; ri++) {
    roleInputs[ri].addEventListener('change', function () {
      state.role = this.value;
      state.remoteError = false;
      state.remoteCodeMissing = false;
      renderBanner(state.role);
      renderAll();
      emitHook('topology:change-role');
    });
  }

  chkBdc.addEventListener('change', function () {
    state.bdc = this.checked;
    if (state.bdc) { state.cdv2 = false; state.cdlegacy = false; }
    if (bannerKey === 'bdc-lock' && !state.bdc) renderBanner(state.role);
    renderAll();
    emitHook('topology:change-modules');
  });
  chkCdv2.addEventListener('change', function () {
    state.cdv2 = this.checked;
    if (state.cdv2) { state.bdc = false; }
    renderAll();
    emitHook('topology:change-modules');
  });
  chkCdLegacy.addEventListener('change', function () {
    state.cdlegacy = this.checked;
    if (state.cdlegacy) { state.bdc = false; }
    renderAll();
    emitHook('topology:change-modules');
  });

  // Brings an off-screen part into view below the sticky header and moves focus to it.
  function bringIntoView(el) {
    var pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    if (!pad) {
      var header = document.querySelector('.hs-header');
      pad = header ? header.getBoundingClientRect().height : 0;
    }
    var y = el.getBoundingClientRect().top + window.scrollY - pad;
    window.scrollTo(window.scrollX, Math.max(0, y));
    el.focus({ preventScroll: true });
  }

  function clearConflictingModule() {
    if (state.bdc) {
      state.bdc = false;
    } else {
      state.cdv2 = false;
      state.cdlegacy = false;
    }
    if (bannerKey === 'bdc-lock') renderBanner(state.role);
    renderAll();
    emitHook('topology:change-modules');
  }

  lockClear.addEventListener('click', function () {
    if (!lockActive) { bringIntoView(document.getElementById('mt-checks')); return; }
    clearConflictingModule();
  });

  for (var mf = 0; mf < modFilterBtns.length; mf++) {
    modFilterBtns[mf].addEventListener('change', function () {
      state.modFilter = this.getAttribute('data-mod-filter');
      renderAll();
    });
  }

  for (var fi = 0; fi < legFilterBtns.length; fi++) {
    legFilterBtns[fi].addEventListener('change', function () {
      state.legacyFilter = this.getAttribute('data-leg-filter');
      renderLegacy();
    });
  }

  document.getElementById('mt-leg-add').addEventListener('click', function () {
    var hostEl = document.getElementById('mt-leg-host');
    var envEl = document.querySelector('input[name="legEnv"]:checked');
    var pathEl = document.getElementById('mt-leg-path');
    var h = hostEl.value.trim();
    var p = pathEl.value.trim();
    if (!h || !p) {
      // The refusal replaces the foot note in the same slot and focuses the empty field.
      state.legacyMissing = true;
      renderAll();
      (h ? pathEl : hostEl).focus();
      return;
    }
    state.legacyMissing = false;
    var envVal = envEl ? envEl.value : 'EVAL';
    var added = { id: String(Date.now()), host: h, env: envVal, path: p };
    state.legacyHosts.push(added);
    hostEl.value = '';
    pathEl.value = '';
    renderAll();
    emitHook('topology:add-legacy', { addedHost: added });
  });

  var hRadios = document.querySelectorAll('input[name="handoffMode"]');
  for (var hi = 0; hi < hRadios.length; hi++) {
    hRadios[hi].addEventListener('change', function () {
      state.handoff = this.value;
      state.remoteError = false;
      state.remoteCodeMissing = false;
      renderBanner(state.handoff === 'offline' ? 'offline-handoff' : state.role);
      renderAll();
      emitHook('topology:change-handoff');
    });
  }

  var verifyBtn = document.getElementById('mt-remote-verify');
  var remoteVerifySeq = 0;
  function invalidateRemoteVerification() {
    var changed = false;
    if (state.remoteVerified) {
      state.remoteVerified = false;
      changed = true;
    }
    if (state.remoteError) {
      state.remoteError = false;
      changed = true;
    }
    if (state.remoteCodeMissing && joinTokenInput && joinTokenInput.value.trim()) {
      state.remoteCodeMissing = false;
      changed = true;
    }
    if (state.busy && remoteTimerOn) {
      remoteVerifySeq++;
    }
    if (changed) {
      if (bannerKey === 'code-missing' || bannerKey === 'error' || bannerKey === 'saved') {
        renderBanner(state.role);
      }
      renderAll();
    }
  }
  function runRemoteVerify() {
    if (state.busy && remoteTimerOn) return;
    if (state.handoff !== 'remote') {
      state.handoff = 'remote';
      renderBanner(state.role);
    }
    var codeVal = joinTokenInput ? joinTokenInput.value.trim() : '';
    if (!codeVal) {
      state.remoteVerified = false;
      state.remoteError = false;
      state.remoteCodeMissing = true;
      renderBanner('code-missing');
      renderAll();
      if (joinTokenInput) {
        bringIntoView(joinTokenInput);
      }
      return;
    }
    var verifiedUrl = adminUrlInput ? adminUrlInput.value.trim() : '';
    var verifiedCode = codeVal;
    var seq = ++remoteVerifySeq;
    state.busy = true;
    state.remoteError = false;
    state.remoteCodeMissing = false;
    remoteTimerOn = true;
    renderAll();
    bringIntoView(remoteProgress);
    emitHook('topology:verify-node');
    runMeter(remoteProgress, 900, function () {
      remoteTimerOn = false;
      state.busy = false;
      var currentUrl = adminUrlInput ? adminUrlInput.value.trim() : '';
      var currentCode = joinTokenInput ? joinTokenInput.value.trim() : '';
      if (seq !== remoteVerifySeq || !currentCode || currentCode !== verifiedCode || currentUrl !== verifiedUrl) {
        state.remoteVerified = false;
        state.remoteCodeMissing = !currentCode;
        renderBanner(!currentCode ? 'code-missing' : state.role);
        renderAll();
        return;
      }
      state.remoteVerified = true;
      setRemoteStatus('passed', T.remoteVerifiedStatus);
      renderBanner(state.role);
      renderAll();
    });
  }
  verifyBtn.addEventListener('click', runRemoteVerify);
  if (joinTokenInput) {
    joinTokenInput.addEventListener('input', invalidateRemoteVerification);
  }
  if (adminUrlInput) {
    adminUrlInput.addEventListener('input', invalidateRemoteVerification);
  }
  bannerRetry.addEventListener('click', function () {
    if (bannerKey === 'error') {
      runRemoteVerify();
    } else if (bannerKey === 'code-missing') {
      if (joinTokenInput) bringIntoView(joinTokenInput);
    } else if (bannerKey === 'copy-failed') {
      bringIntoView(document.getElementById('mt-offline-panel'));
      document.getElementById('mt-offline-copy').focus({ preventScroll: true });
    } else if (bannerKey === 'legacy-missing') {
      bringIntoView(document.getElementById('mt-legacy-section'));
      document.getElementById('mt-leg-host').focus({ preventScroll: true });
    } else {
      bringIntoView(document.getElementById('mt-checks'));
    }
  });
  function switchToOfflineBundle() {
    state.handoff = 'offline';
    state.remoteError = false;
    state.remoteCodeMissing = false;
    renderBanner('offline-handoff');
    renderAll();
    bringIntoView(document.getElementById('mt-offline-panel'));
    emitHook('topology:change-handoff');
  }
  bannerOffline.addEventListener('click', switchToOfflineBundle);

  // A refused clipboard write never throws: the status line says the copy failed and
  // the bundle text is selected so it can be copied by keyboard.
  function setOfflineStatus(tone, text) {
    setStatusLine(offlineStatus, document.getElementById('mt-offline-status-icon'), document.getElementById('mt-offline-status-text'), tone, text);
  }
  function copyFailed() {
    setOfflineStatus('unknown', T.offlineCopyFailed);
    try { payloadEl.focus({ preventScroll: true }); payloadEl.select(); } catch (e) { /* selection is optional */ }
  }
  function copySucceeded() {
    setOfflineStatus('passed', T.offlineCopied);
  }
  document.getElementById('mt-offline-copy').addEventListener('click', function () {
    var payload = payloadEl.value;
    emitHook('topology:copy-bundle', { payload: payload });
    var p = null;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') p = navigator.clipboard.writeText(payload);
    } catch (e) { p = null; }
    if (p && typeof p.then === 'function') { p.then(copySucceeded, copyFailed); } else { copyFailed(); }
  });

  var exportBtn = document.getElementById('mt-offline-export');
  exportBtn.addEventListener('click', function () {
    var prog = document.getElementById('mt-offline-progress');
    if (exportBtn.disabled || exportBusy) return;
    exportBusy = true;
    offlineTimerOn = true;
    exportBtn.disabled = true;
    handoffSection.setAttribute('aria-busy', 'true');
    prog.setAttribute('data-on', 'true');
    offlineStatus.setAttribute('data-on', 'false');
    emitHook('topology:export', { payload: payloadEl.value });
    runMeter(prog, 800, function () {
      offlineTimerOn = false;
      exportBusy = false;
      handoffSection.setAttribute('aria-busy', 'false');
      prog.setAttribute('data-on', 'false');
      offlineStatus.setAttribute('data-on', 'true');
      exportBtn.disabled = state.handoff !== 'offline';
      setOfflineStatus('passed', T.offlineExported);
    });
  });

  var continueBtn = document.getElementById('mt-continue');
  var footerNoteEl = document.getElementById('mt-footer-note');
  var footerNoteTextEl = document.getElementById('mt-footer-note-text');
  var saveProgEl = document.getElementById('mt-save-progress');
  var saveSectionEl = document.getElementById('mt-save-section');
  if (continueBtn) {
    continueBtn.addEventListener('click', function () {
      if (continueBtn.disabled || saveBusy) return;
      saveBusy = true;
      saveTimerOn = true;
      continueBtn.disabled = true;
      if (saveSectionEl) saveSectionEl.setAttribute('aria-busy', 'true');
      if (footerNoteEl) footerNoteEl.setAttribute('data-on', 'false');
      if (saveProgEl) saveProgEl.setAttribute('data-on', 'true');
      emitHook('topology:save');
      runMeter(saveProgEl, 700, function () {
        saveTimerOn = false;
        saveBusy = false;
        if (saveSectionEl) saveSectionEl.setAttribute('aria-busy', 'false');
        if (saveProgEl) saveProgEl.setAttribute('data-on', 'false');
        if (footerNoteEl) footerNoteEl.setAttribute('data-on', 'true');
        if (footerNoteTextEl) footerNoteTextEl.textContent = T.footerSaved;
        renderBanner('saved');
        renderAll();
      });
    });
  }
})();
