import type { Dictionary } from "@/lib/i18n";

const de: Dictionary = {
  meta: {
    title: "PrimeLapse | Timelapse mit Profi-Kontrolle",
    description:
      "Timelapse-App für iPhone mit manueller RAW-Kamera, Direktvideo in Apple Log und HDR, 4K-HEVC-Export und Intervallaufnahme.",
  },
  nav: {
    features: "Features",
    download: "Download",
  },
  hero: {
    imageAlt: "Alpine Landschaft, Timelapse mit PrimeLapse",
    tagline: "Wie eine Profi-Kamera.",
    description:
      "Manuelle RAW-Kontrolle, 4K-Export und Intervallaufnahme. Direkt auf dem iPhone.",
    appStoreAria: "PrimeLapse im App Store laden",
    appStoreAlt: "Laden im App Store",
    appStoreBadge: "/app-store-badge-de.svg",
  },
  features: {
    label: "Key Features",
    title: "Alles, was zählt.",
    items: [
      {
        label: "Pro RAW Kamera",
        title: "Manuelle Profi-Kontrolle",
        description:
          "RAW-Fotos und Direktvideo in Apple Log oder HDR, je nach iPhone. Belichtung, Fokus und Weißabgleich voll manuell.",
      },
      {
        label: "4K Video Export",
        title: "Bis zu 100 Mbit/s",
        description:
          "Einzelbilder in der App zu einem Timelapse-Video rendern. Bei 4K-Export bis zu 100 Mbit/s Bitrate wählbar.",
      },
      {
        label: "4:3 und 16:9",
        title: "Sensorformat & Video",
        description:
          "Einzelbild-Timelapse im nativen Sensorformat 4:3. Direktvideo wählbar in 4:3 oder 16:9.",
      },
      {
        label: "Intervallaufnahme",
        title: "Volle Kontrolle",
        description:
          "Aufnahme in festen Abständen. Intervall von 1 bis 30 Sekunden, Bildzahl von 50 bis 3.600.",
      },
      {
        label: "Systemkamera-Feeling",
        title: "Sofort vertraut",
        description:
          "Gewohnt an manuelle Systemkameras? PrimeLapse nutzt eine vertraute Bedienlogik. Hobby- und Berufsfotografen finden sich schnell zurecht.",
      },
    ],
  },
  showcase: {
    label: "Aufnahme",
    title: "Mit PrimeLapse aufgenommen.",
    playLabel: "Video abspielen",
    replayLabel: "Nochmal abspielen",
  },
  download: {
    title: "Bereit für deine nächste Timelapse?",
    description: "Lade PrimeLapse im App Store herunter.",
    appStoreAria: "PrimeLapse im App Store laden",
    appStoreAlt: "Laden im App Store",
  },
  footer: {
    imprint: "Impressum",
    privacy: "Datenschutz",
    terms: "AGB",
    rights: "Alle Rechte vorbehalten.",
  },
  imprint: {
    title: "Impressum",
    publisher: "Herausgeber",
    postalAddress: "Postanschrift",
    contact: "Kontakt",
    email: "E-Mail",
  },
  cookies: {
    title: "Cookie-Richtlinie",
    subtitle: "Zuletzt aktualisiert: Juni 2026",
    sections: [
      {
        title: "Verwendung von Cookies",
        paragraphs: [
          "Diese Website verwendet nur technisch notwendige Cookies, die für den Betrieb und die Sicherheit der Seite erforderlich sind. Wir verwenden keine Analyse-, Tracking- oder Marketing-Cookies.",
        ],
      },
      {
        title: "Rechtsgrundlage",
        paragraphs: [
          "Da nur unbedingt erforderliche Cookies verwendet werden, ist keine Einwilligung nach geltendem Datenschutz- und ePrivacy-Recht erforderlich. Du wirst durch diesen Hinweis informiert.",
        ],
      },
    ],
  },
  privacy: {
    title: "Datenschutzerklärung",
    subtitle: "Zuletzt aktualisiert: Juli 2026",
    cookiePolicyLink: "Cookie-Richtlinie",
    labels: {
      controller: "Verantwortlicher",
      provider: "Anbieter",
      email: "E-Mail",
      noCloud: "Keine Cloud von uns:",
      exercise: "Ausübung:",
      appData: "App-Daten:",
      purchaseData: "Kaufdaten:",
      analyticsData: "Analysedaten:",
      supportEmails: "Support-E-Mails:",
    },
    sections: [
      {
        title: "1. Verantwortlicher",
        paragraphs: [
          `PrimeLapse (die „App") wird veröffentlicht von {{publisher}} („wir", „uns", „unser"). Kontakt: {{email}}.`,
          "Für die Zwecke des Datenschutzrechts (z. B. DSGVO/DSG) sind wir Verantwortlicher für die Verarbeitung, die wir bestimmen. Apple, RevenueCat und Mixpanel verarbeiten bestimmte Daten als eigenständige Verantwortliche oder in unserem Auftrag; siehe Abschnitte 5 und 8.",
        ],
      },
      {
        title: "2. Geltungsbereich",
        paragraphs: [
          `Diese Datenschutzerklärung gilt für die iOS-App „PrimeLapse" und diese Website. Sie erklärt, welche Daten verarbeitet werden, zu welchen Zwecken und welche Rechte du hast.`,
        ],
      },
      {
        title: "3. Daten in der App (auf dem Gerät)",
        list: [
          "Aufnahmedaten: Fotos, Videos und Metadaten (z. B. Belichtung), lokal auf deinem iPhone.",
          "Optional Standort/GPS: nur wenn du den Standortzugriff erlaubst, kann der Aufnahmeort in Foto-Metadaten gespeichert werden.",
          "App-Einstellungen: Kamera- und Export-Präferenzen, Onboarding-Status — lokal gespeichert.",
          "Berechtigungen: Kamera (Aufnahme und Live-Vorschau), Fotos/Mediathek (optionaler Export), Standort (optional). Widerruf jederzeit in iOS unter Einstellungen → PrimeLapse.",
        ],
        paragraphs: [
          "{{noCloud}} PrimeLapse ist eine Offline-App. Aufnahmen und Projekte bleiben standardmässig auf deinem iPhone. Die App überträgt deine Timelapse-Inhalte nicht an eigene Server. Du kannst Inhalte in der App löschen oder die App deinstallieren.",
        ],
      },
      {
        title: "4. Daten auf der Website",
        list: [
          "Beim Besuch dieser Website können Standard-Server-Logs verarbeitet werden (z. B. IP-Adresse, User-Agent, Zeitstempel) über unseren Hosting-Anbieter Vercel, für Betrieb, Sicherheit und Fehlerdiagnose.",
          "Wir verwenden auf dieser Website keine Tracking- oder Marketing-Cookies. Details findest du in unserer Cookie-Richtlinie.",
        ],
      },
      {
        title: "5. Analysedaten (Mixpanel)",
        paragraphs: [
          "Nach deiner Zustimmung zu dieser Datenschutzerklärung in der App erfasst PrimeLapse anonymisierte bzw. pseudonyme Nutzungsereignisse über Mixpanel (Mixpanel, Inc.), um die App weiterzuentwickeln (z. B. Onboarding abgeschlossen, Aufnahme gestartet/beendet, Paywall, Kauf/Wiederherstellung, Export).",
          "Es werden keine Timelapse-Inhalte, Fotos oder genaue Standorte an Mixpanel gesendet. Es findet kein Werbe-Tracking statt. Die Auswertung erfolgt über Mixpanel (ggf. mit EU-Datenresidenz, soweit von uns konfiguriert).",
          "Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), soweit die Analyse nach Zustimmung in der App startet. Du kannst der weiteren Analyse widersprechen bzw. uns unter {{email}} kontaktieren. Weitere Informationen findest du in den Datenschutzhinweisen von Mixpanel.",
        ],
      },
      {
        title: "6. Käufe und Freischaltungen (Apple, RevenueCat)",
        paragraphs: [
          "In-App-Käufe (z. B. „PrimeLapse Pro\") werden über den Apple App Store abgewickelt. Wir erhalten keine Zahlungskartendaten.",
          "Zur Verwaltung von Kaufstatus und Freischaltungen (Entitlements) nutzen wir RevenueCat. RevenueCat verarbeitet dazu kauf- und gerätebezogene Metadaten, die für die Freischaltung und Wiederherstellung von Käufen nötig sind. Details findest du in den Datenschutzhinweisen von Apple und RevenueCat.",
        ],
      },
      {
        title: "7. Zwecke und Rechtsgrundlagen (Art. 6 DSGVO)",
        list: [
          "Bereitstellung der App-Funktionen und Abwicklung von Käufen (Vertragserfüllung bzw. vorvertragliche Massnahmen).",
          "Kamera-, Foto- und ggf. Standortzugriff nach deiner Einwilligung in iOS (widerrufbar in den Einstellungen).",
          "Produktanalyse über Mixpanel nach Zustimmung zur Datenschutzerklärung in der App (Einwilligung).",
          "Betrieb und Sicherheit der Website (berechtigtes Interesse).",
        ],
        paragraphs: [
          "Wir nutzen deine Daten nicht für personalisierte Werbung. Analyse dient der Produktverbesserung, nicht dem Marketing-Targeting.",
        ],
      },
      {
        title: "8. Drittanbieter",
        list: [
          "Apple (App Store): Verteilung der App, Abwicklung von In-App-Käufen und kaufbezogene Verarbeitung gemäss den Datenschutzhinweisen von Apple.",
          "RevenueCat: Verwaltung von Käufen und Entitlements. Siehe die Datenschutzhinweise von RevenueCat.",
          "Mixpanel: produktbezogene Analyse in der App. Siehe die Datenschutzhinweise von Mixpanel.",
          "Vercel (Website-Hosting): Hosting dieser Website und Verarbeitung von Server-Logs. Siehe die Datenschutzhinweise von Vercel.",
        ],
        paragraphs: [
          "Werden Daten ausserhalb der Schweiz/des EWR/UK verarbeitet, setzen die Anbieter in der Regel Standardvertragsklauseln oder gleichwertige Schutzmassnahmen ein.",
        ],
      },
      {
        title: "9. Speicherdauer",
        list: [
          "{{appData}} verbleiben auf deinem Gerät, bis du sie löschst oder die App deinstallierst.",
          "{{purchaseData}} werden von Apple und, soweit betroffen, von RevenueCat gemäss deren gesetzlichen und betrieblichen Anforderungen aufbewahrt.",
          "{{analyticsData}} werden von Mixpanel gemäss deren Aufbewahrungsregeln und unseren Einstellungen verarbeitet; du kannst uns für Widerspruch bzw. Löschanfragen kontaktieren.",
          "{{supportEmails}} nur so lange, wie für die Bearbeitung deiner Anfrage und gesetzliche Pflichten nötig.",
        ],
      },
      {
        title: "10. Deine Rechte",
        paragraphs: [
          "Je nach Wohnsitz hast du u. a. Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch, Datenübertragbarkeit und Widerruf erteilter Einwilligungen (z. B. Kamerazugriff in iOS).",
          "{{exercise}} {{email}}. Für App-Store-Kaufdaten kannst du Apple direkt über deine Kontoeinstellungen kontaktieren. Beschwerden kannst du bei der zuständigen Aufsichtsbehörde einreichen (z. B. EDÖB in der CH).",
        ],
      },
      {
        title: "11. Kinder",
        paragraphs: [
          "PrimeLapse richtet sich nicht an Kinder unter 13 Jahren (bzw. dem höheren Mindestalter in deinem Land). Wir erheben wissentlich keine personenbezogenen Daten von Kindern.",
        ],
      },
      {
        title: "12. Sicherheit",
        paragraphs: [
          "Wir nutzen die Sicherheitsmechanismen von iOS und HTTPS für die Website. Kein System ist zu 100 % sicher. Wir minimieren die Verarbeitung, indem wir deine Aufnahmen nicht auf unsere Server hochladen.",
        ],
      },
      {
        title: "13. Änderungen",
        paragraphs: [
          "Wir können diese Erklärung bei rechtlichen, technischen oder geschäftlichen Änderungen aktualisieren. Die aktuelle Fassung ist immer auf dieser Website verfügbar.",
        ],
      },
      {
        title: "14. Kontakt",
        paragraphs: [
          "{{controller}}: {{name}} ({{role}})",
          "{{emailLabel}}: {{email}}. In der App auch über Speicher → Feedback.",
        ],
      },
    ],
  },
  terms: {
    title: "Nutzungsbedingungen",
    subtitle: "Zuletzt aktualisiert: Juli 2026",
    labels: {
      provider: "Anbieter",
      email: "E-Mail",
    },
    sections: [
      {
        title: "1. Vereinbarung",
        paragraphs: [
          `Mit dem Download, der Installation oder der Nutzung der iOS-App „PrimeLapse" (die „App") akzeptierst du diese Nutzungsbedingungen. Wenn du nicht einverstanden bist, nutze die App nicht.`,
        ],
      },
      {
        title: "2. Anbieter",
        paragraphs: [
          "PrimeLapse wird entwickelt und bereitgestellt von {{publisher}}. Kontakt: {{email}}.",
        ],
      },
      {
        title: "3. Zweck der App",
        paragraphs: [
          "PrimeLapse ist eine Timelapse- und Kamera-App für iPhone mit manueller Profi-Kontrolle (u. a. RAW/ProRAW/DNG, Apple Log, HDR, Belichtung, Weißabgleich, Intervallaufnahme, 4K-Export). Die App ist für kreative und private Aufnahmen gedacht.",
          "PrimeLapse ist kein Ersatz für professionelle Aufnahme-, Überwachungs- oder Sicherheitsausrüstung. Verlasse dich nicht auf die App in Situationen, in denen Fehler Schaden verursachen könnten. Beachte stets geltende Gesetze, insbesondere beim Filmen an öffentlichen Orten oder mit Drohnenregeln.",
        ],
      },
      {
        title: "4. Deine Pflichten",
        list: [
          "Die App nur rechtmässig und verantwortungsvoll nutzen — insbesondere Persönlichkeits-, Urheber- und Hausrechte beim Aufnehmen an öffentlichen Orten oder auf fremdem Grund.",
          "Verstehen, dass Aufnahmequalität von Hardware, Licht, Einstellungen und Umgebung abhängt.",
          "Sicherstellen, dass dein Gerät kompatibel ist und die App aktuell gehalten wird.",
          "Wichtige Projekte regelmässig sichern (z. B. Export oder Dateien-App). Für Datenverlust durch Gerätefehler, iOS-Updates, App-Löschung oder Nutzung ausserhalb der App-Funktionen übernehmen wir keine Haftung, soweit gesetzlich zulässig.",
        ],
      },
      {
        title: "5. In-App-Käufe und PrimeLapse Pro",
        paragraphs: [
          "PrimeLapse kann kostenpflichtige Inhalte und Funktionen anbieten. Aktuell bieten wir den einmaligen Kauf „PrimeLapse Pro“ über den Apple App Store an.",
          "Im kostenlosen Testmodus sind bis zu 50 Bilder pro Projekt und bis zu 10 Bilder im Vorschau-Ordner möglich; Direkt-Video stoppt nach 50 Frames. Weitere Funktionen können eingeschränkt sein. Mit Erwerb von PrimeLapse Pro entfallen diese Einschränkungen (bis zu 3.600 Einzelbilder pro Aufnahme; Direkt-Video, solange Speicher und Akku reichen). Bereits gespeicherte Bilder und Projekte bleiben erhalten, auch wenn die kostenlose Begrenzung wieder gilt.",
          "Käufe werden ausschliesslich über den Apple App Store abgewickelt. Wir erhalten keine Zahlungskartendaten. Preise, Steuern und Währungen werden von Apple angezeigt und abgerechnet. Zur Verwaltung von Käufen und Freischaltungen nutzen wir RevenueCat.",
          "Wir können Funktionen, Preise und zusätzliche Kaufmodelle (einschliesslich Abonnements) später anbieten oder anpassen. Ein bestehender Lifetime-Kauf von PrimeLapse Pro bleibt im Rahmen der zum Kaufzeitpunkt geltenden Leistungsbeschreibung und der Apple-Regeln gültig, soweit gesetzlich zulässig. Neue Funktionen können kostenlos, als Teil von PrimeLapse Pro oder als separates Angebot bereitgestellt werden.",
          "Rückerstattungen richten sich nach den Richtlinien von Apple und dem für dich geltenden Verbraucherschutzrecht. Abonnements, falls angeboten, kannst du in den iOS-Einstellungen vor der Verlängerung kündigen.",
        ],
      },
      {
        title: "6. Geistiges Eigentum",
        paragraphs: [
          "Alle Rechte an PrimeLapse, dem Code, Design und den Inhalten der App liegen bei {{name}}. Du darfst die App nicht kopieren, modifizieren, zurückentwickeln oder weiterverbreiten, ausser soweit zwingendes Recht dies erlaubt.",
          "Deine eigenen Fotos und Videos gehören dir. PrimeLapse beansprucht kein Eigentum an deinen Aufnahmen.",
        ],
      },
      {
        title: "7. Gewährleistung",
        paragraphs: [
          `Die App wird „wie besehen" und „wie verfügbar" bereitgestellt. Wir garantieren nicht, dass sie unterbrechungsfrei, fehlerfrei oder für jeden Zweck geeignet ist.`,
        ],
      },
      {
        title: "8. Haftungsbeschränkung",
        paragraphs: [
          "Soweit gesetzlich zulässig, haften wir nicht für indirekte, zufällige, besondere oder Folgeschäden, einschliesslich Datenverlust. Unsere Gesamthaftung im Zusammenhang mit der App ist auf die Beträge begrenzt, die du in den 12 Monaten vor dem haftungsbegründenden Ereignis für PrimeLapse bezahlt hast. Zwingende gesetzliche Haftung (z. B. bei Vorsatz) bleibt unberührt.",
        ],
      },
      {
        title: "9. Änderungen",
        paragraphs: [
          "Wir können PrimeLapse und diese Bedingungen aktualisieren. Die aktuelle Fassung wird auf dieser Website veröffentlicht. Die fortgesetzte Nutzung nach Änderungen gilt als Zustimmung, soweit gesetzlich zulässig.",
        ],
      },
      {
        title: "10. Kündigung",
        paragraphs: [
          "Du kannst die Nutzung jederzeit beenden, indem du die App deinstallierst. Wir können den Zugang bei Verstössen gegen diese Bedingungen oder bei gesetzlichen Anforderungen einschränken.",
        ],
      },
      {
        title: "11. Anwendbares Recht",
        paragraphs: [
          "Es gilt Schweizer Recht. Gerichtsstand ist, soweit zulässig, die Schweiz. Zwingende Verbraucherschutzrechte in deinem Wohnsitzland bleiben unberührt.",
        ],
      },
      {
        title: "12. Kontakt",
        paragraphs: [
          "{{provider}}: {{name}} ({{role}})",
          "{{emailLabel}}: {{email}}",
        ],
      },
    ],
  },
};

export default de;
