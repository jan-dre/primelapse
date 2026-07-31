import type { Dictionary } from "@/lib/i18n";

const en: Dictionary = {
  meta: {
    title: "PrimeLapse | Pro Timelapse Control",
    description:
      "Timelapse app for iPhone with manual RAW camera, direct video in Apple Log and HDR, 4K HEVC export, and interval shooting.",
  },
  nav: {
    features: "Features",
    download: "Download",
  },
  hero: {
    imageAlt: "Alpine landscape, timelapse with PrimeLapse",
    tagline: "Like a pro camera.",
    description:
      "Manual RAW control, 4K export, and interval shooting. Right on your iPhone.",
    appStoreAria: "Download PrimeLapse on the App Store",
    appStoreAlt: "Download on the App Store",
    appStoreBadge: "/app-store-badge-en.svg",
  },
  features: {
    label: "Key Features",
    title: "Everything that matters.",
    items: [
      {
        label: "Pro RAW Camera",
        title: "Manual pro control",
        description:
          "RAW photos and direct video in Apple Log or HDR, depending on your iPhone. Full manual exposure, focus, and white balance.",
      },
      {
        label: "4K Video Export",
        title: "Up to 100 Mbps",
        description:
          "Render single frames into a timelapse video in the app. Up to 100 Mbps bitrate when exporting in 4K.",
      },
      {
        label: "4:3 and 16:9",
        title: "Sensor format & video",
        description:
          "Single-frame timelapse in native 4:3 sensor format. Direct video selectable in 4:3 or 16:9.",
      },
      {
        label: "Interval Shooting",
        title: "Full control",
        description:
          "Capture at fixed intervals from 1 to 30 seconds, with 50 to 3,600 frames per sequence.",
      },
      {
        label: "System Camera Feel",
        title: "Instantly familiar",
        description:
          "Used to manual system cameras? PrimeLapse uses familiar controls. Hobby and pro photographers feel at home quickly.",
      },
    ],
  },
  showcase: {
    label: "Sample",
    title: "Shot with PrimeLapse.",
    playLabel: "Play video",
    replayLabel: "Play again",
  },
  download: {
    title: "Ready for your next timelapse?",
    description: "Download PrimeLapse on the App Store.",
    appStoreAria: "Download PrimeLapse on the App Store",
    appStoreAlt: "Download on the App Store",
  },
  footer: {
    imprint: "Imprint",
    privacy: "Privacy",
    terms: "Terms",
    rights: "All rights reserved.",
  },
  imprint: {
    title: "Imprint",
    publisher: "Publisher",
    postalAddress: "Postal address",
    contact: "Contact",
    email: "Email",
  },
  cookies: {
    title: "Cookie Policy",
    subtitle: "Last updated: June 2026",
    sections: [
      {
        title: "Use of cookies",
        paragraphs: [
          "This website uses only technically necessary cookies required for operation and security. We do not use analytics, tracking, or marketing cookies.",
        ],
      },
      {
        title: "Legal basis",
        paragraphs: [
          "Because only strictly necessary cookies are used, no consent is required under applicable data protection and ePrivacy laws. You are informed by this notice.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "Last updated: July 2026",
    cookiePolicyLink: "Cookie Policy",
    labels: {
      controller: "Controller",
      provider: "Provider",
      email: "Email",
      noCloud: "No cloud from us:",
      exercise: "How to exercise:",
      appData: "App data:",
      purchaseData: "Purchase data:",
      analyticsData: "Analytics data:",
      supportEmails: "Support emails:",
    },
    sections: [
      {
        title: "1. Who we are",
        paragraphs: [
          "PrimeLapse (the \"App\") is published by {{publisher}} (\"we\", \"us\", \"our\"). Contact: {{email}}.",
          "For data protection purposes (e.g. GDPR/FADP), we act as the controller for processing we determine. Apple, RevenueCat, and Mixpanel process certain data as independent controllers or on our behalf; see sections 5 and 8.",
        ],
      },
      {
        title: "2. Scope",
        paragraphs: [
          "This privacy policy applies to the iOS app \"PrimeLapse\" and this website. It explains what data is processed, for what purposes, and your rights.",
        ],
      },
      {
        title: "3. Data in the app (on device)",
        list: [
          "Recording data: photos, videos, and metadata (e.g. exposure), stored locally on your iPhone.",
          "Optional location/GPS: only if you allow location access, the recording location may be stored in photo metadata.",
          "App settings: camera and export preferences, onboarding status — stored locally.",
          "Permissions: Camera (recording and live preview), Photos/media library (optional export), Location (optional). You can revoke permissions anytime in iOS under Settings → PrimeLapse.",
        ],
        paragraphs: [
          "{{noCloud}} PrimeLapse is an offline app. Recordings and projects remain on your iPhone by default. The App does not transmit your timelapse content to its own servers. You can delete content in the App or by uninstalling it.",
        ],
      },
      {
        title: "4. Data on the website",
        list: [
          "When visiting this website, standard server logs may be processed (e.g. IP address, user agent, timestamp) via our hosting provider Vercel, for operation, security, and diagnostics.",
          "We do not use tracking or marketing cookies on this website. See our Cookie Policy for details.",
        ],
      },
      {
        title: "5. Analytics data (Mixpanel)",
        paragraphs: [
          "After you agree to this Privacy Policy in the App, PrimeLapse collects anonymized or pseudonymous usage events via Mixpanel (Mixpanel, Inc.) to help improve the App (e.g. onboarding completed, recording started/stopped, paywall, purchase/restore, export).",
          "No timelapse content, photos, or precise locations are sent to Mixpanel. No advertising tracking takes place. Analysis is performed via Mixpanel (with EU data residency where we configure it).",
          "The legal basis is your consent (Art. 6(1)(a) GDPR) where analytics start after you agree in the App. You may object to further analysis or contact us at {{email}}. See Mixpanel's privacy notices for more information.",
        ],
      },
      {
        title: "6. Purchases and unlocks (Apple, RevenueCat)",
        paragraphs: [
          "In-app purchases (for example \"PrimeLapse Pro\") are processed through the Apple App Store. We do not receive payment card data.",
          "To manage purchase status and unlocks (entitlements) we use RevenueCat. RevenueCat processes purchase- and device-related metadata needed to unlock and restore purchases. See Apple's and RevenueCat's privacy notices for details.",
        ],
      },
      {
        title: "7. Purposes and legal bases (Art. 6 GDPR)",
        list: [
          "Providing app functionality and processing purchases (contract performance or pre-contractual steps).",
          "Camera, Photos, and (where applicable) Location access based on your consent in iOS (revocable in settings).",
          "Product analytics via Mixpanel after you agree to the Privacy Policy in the App (consent).",
          "Operation and security of the website (legitimate interest).",
        ],
        paragraphs: [
          "We do not use your data for personalized advertising. Analytics are for product improvement, not marketing targeting.",
        ],
      },
      {
        title: "8. Third-party services",
        list: [
          "Apple (App Store): app distribution, in-app purchase processing, and purchase-related processing per Apple's privacy notices.",
          "RevenueCat: purchase and entitlement management. See RevenueCat's privacy notices.",
          "Mixpanel: product analytics in the app. See Mixpanel's privacy notices.",
          "Vercel (website hosting): hosting this website and processing server logs. See Vercel's privacy notices.",
        ],
        paragraphs: [
          "Where data is processed outside Switzerland/EEA/UK, providers typically use standard contractual clauses or equivalent safeguards.",
        ],
      },
      {
        title: "9. Retention",
        list: [
          "{{appData}} remain on your device until you delete them or uninstall the app.",
          "{{purchaseData}} are retained by Apple and, where applicable, RevenueCat per their legal and operational requirements.",
          "{{analyticsData}} are processed by Mixpanel per their retention rules and our configuration; you may contact us to object or request deletion.",
          "{{supportEmails}} only as long as needed to handle your request and comply with legal obligations.",
        ],
      },
      {
        title: "10. Your rights",
        paragraphs: [
          "Depending on where you live, you may have rights to access, rectify, delete, restrict, object, port your data, and withdraw consent (e.g. camera access in iOS).",
          "{{exercise}} {{email}}. For App Store purchase data, you may also contact Apple via your account settings. You may lodge a complaint with your supervisory authority (e.g. FDPIC in CH).",
        ],
      },
      {
        title: "11. Children",
        paragraphs: [
          "PrimeLapse is not intended for children under 13 (or the higher minimum age in your country). We do not knowingly collect personal data from children.",
        ],
      },
      {
        title: "12. Security",
        paragraphs: [
          "We use iOS security mechanisms and HTTPS for the website. No system is 100% secure. We minimize processing by not uploading your captures to our servers.",
        ],
      },
      {
        title: "13. Changes",
        paragraphs: [
          "We may update this policy for legal, technical, or business changes. The current version is always available on this website.",
        ],
      },
      {
        title: "14. Contact",
        paragraphs: [
          "{{controller}}: {{name}} ({{role}})",
          "{{emailLabel}}: {{email}}. In the App also via Storage → Feedback.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    subtitle: "Last updated: July 2026",
    labels: {
      provider: "Provider",
      email: "Email",
    },
    sections: [
      {
        title: "1. Agreement",
        paragraphs: [
          "By downloading, installing, or using the iOS app \"PrimeLapse\" (the \"App\"), you agree to these terms. If you do not agree, do not use the App.",
        ],
      },
      {
        title: "2. Provider",
        paragraphs: [
          "PrimeLapse is developed and provided by {{publisher}}. Contact: {{email}}.",
        ],
      },
      {
        title: "3. Purpose of the app",
        paragraphs: [
          "PrimeLapse is a timelapse and camera app for iPhone with manual pro control (including RAW/ProRAW/DNG, Apple Log, HDR, exposure, white balance, interval shooting, and 4K export). The app is intended for creative and private capture.",
          "PrimeLapse is not a replacement for professional capture, surveillance, or safety equipment. Do not rely on the app where errors could cause harm. Always comply with applicable laws, especially when filming in public or under drone regulations.",
        ],
      },
      {
        title: "4. Your responsibilities",
        list: [
          "Use the App only in accordance with applicable law — in particular personality rights, copyrights, and property rights when recording in public places or on private property.",
          "Understand that capture quality depends on hardware, light, settings, and environment.",
          "Ensure your device is compatible and keep the App up to date.",
          "Regularly back up important projects (e.g. export or the Files app). To the extent permitted by law, we accept no liability for data loss from device failure, iOS updates, app deletion, or use outside the App's intended functions.",
        ],
      },
      {
        title: "5. In-app purchases and PrimeLapse Pro",
        paragraphs: [
          "PrimeLapse may offer paid content and features. We currently offer the one-time purchase \"PrimeLapse Pro\" through the Apple App Store.",
          "In free trial mode, up to 50 photos per project and up to 10 photos in the preview folder are allowed; direct video recording stops after 50 frames. Other features may be limited. Purchasing PrimeLapse Pro removes these limits (up to 3,600 individual frames per recording; direct video for as long as storage and battery allow). Already saved photos and projects remain even if the free limits apply again.",
          "Purchases are processed exclusively through the Apple App Store. We do not receive payment card data. Prices, taxes, and currencies are shown and charged by Apple. We use RevenueCat to manage purchases and unlocks.",
          "We may later offer or adjust features, prices, and additional purchase models (including subscriptions). An existing lifetime purchase of PrimeLapse Pro remains valid under the feature description applicable at purchase and Apple's rules, to the extent permitted by law. New features may be provided free of charge, as part of PrimeLapse Pro, or as a separate offering.",
          "Refunds follow Apple's policies and applicable consumer protection law. Subscriptions, if offered, can be cancelled in iOS settings before renewal.",
        ],
      },
      {
        title: "6. Intellectual property",
        paragraphs: [
          "All rights in PrimeLapse, its code, design, and content belong to {{name}}. You may not copy, modify, reverse engineer, or redistribute the app except as mandatory law allows.",
          "Your own photos and videos belong to you. PrimeLapse claims no ownership of your captures.",
        ],
      },
      {
        title: "7. Warranty",
        paragraphs: [
          "The app is provided \"as is\" and \"as available\". We do not warrant uninterrupted, error-free operation or fitness for every purpose.",
        ],
      },
      {
        title: "8. Limitation of liability",
        paragraphs: [
          "To the extent permitted by law, we are not liable for indirect, incidental, special, or consequential damages, including data loss. Our total liability relating to the app is limited to amounts you paid for PrimeLapse in the 12 months before the event giving rise to the claim. Mandatory liability (e.g. for intent) remains unaffected.",
        ],
      },
      {
        title: "9. Changes",
        paragraphs: [
          "We may update PrimeLapse and these terms. The current version is published on this website. Continued use after changes constitutes acceptance where legally permitted.",
        ],
      },
      {
        title: "10. Termination",
        paragraphs: [
          "You may stop using the app at any time by uninstalling it. We may restrict access for violations of these terms or legal requirements.",
        ],
      },
      {
        title: "11. Governing law",
        paragraphs: [
          "Swiss law applies. Jurisdiction is Switzerland where permitted. Mandatory consumer protections in your country of residence remain unaffected.",
        ],
      },
      {
        title: "12. Contact",
        paragraphs: [
          "{{provider}}: {{name}} ({{role}})",
          "{{emailLabel}}: {{email}}",
        ],
      },
    ],
  },
};

export default en;
