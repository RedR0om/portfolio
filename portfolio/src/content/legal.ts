import type { LegalPage, ProjectLink } from "@/types";

export const legalPages: LegalPage[] = [
  {
    slug: "terms",
    title: "Terms of Use",
    updatedAt: "2026-07-20",
    sections: [
      {
        heading: "Agreement",
        body: "By using this website, you agree to these terms. This site is operated by James Raphael Ibay as an individual. Content is provided for information, portfolio showcase, and commission inquiries.",
      },
      {
        heading: "Third-party downloads",
        body: "Some projects link to free downloads on itch.io or other platforms. Those downloads are subject to the host platform’s terms. I am not responsible for third-party platform outages or policy changes.",
      },
      {
        heading: "Commissions",
        body: "Commission work is governed by a written scope and agreement between you and me. Website forms are inquiries only and do not create a binding contract until terms are accepted in writing.",
      },
      {
        heading: "Intellectual property",
        body: "Unless otherwise stated, site design, writing, and original media on this website are owned by James Raphael Ibay. You may not reuse them without permission. Licenses for itch.io releases are defined on each itch.io page.",
      },
      {
        heading: "Limitation",
        body: "This site is provided as-is. To the extent permitted by law, I am not liable for indirect or consequential damages arising from use of the site or linked third-party platforms.",
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy",
    updatedAt: "2026-12-09",
    sections: [
      {
        heading: "Scope",
        body: "This policy covers this website. My games can have their own privacy policies, which explain what happens when you play them. Pabili Po! uses online leaderboards and, on Android, optional rewarded ads, so it has a separate policy and account deletion page.",
        links: [
          { label: "Pabili Po! Privacy Policy", href: "/legal/pabili-po-privacy" },
          {
            label: "Pabili Po! Account & Data Deletion",
            href: "/legal/pabili-po-delete-account",
          },
        ],
      },
      {
        heading: "What I collect",
        body: "If you submit a contact or commission form, I receive the information you provide (such as name, email, and project details) so I can respond. Analytics may be added in the future; this policy will be updated accordingly.",
      },
      {
        heading: "How I use it",
        body: "Inquiry data is used only to evaluate and respond to your message, and to maintain records of professional correspondence. I do not sell your information.",
      },
      {
        heading: "Third parties",
        body: "Downloads and activity on itch.io are handled by itch.io under their privacy policy. Email delivery providers (if configured) process message content solely to deliver mail.",
      },
      {
        heading: "Contact",
        body: "For privacy questions, contact me using the email listed on the Contact page.",
      },
    ],
  },
  {
    slug: "pabili-po-privacy",
    title: "Pabili Po! Privacy Policy",
    updatedAt: "2026-12-10",
    description:
      "How Pabili Po! handles leaderboard usernames and scores, on-device saves, and optional Google AdMob rewarded ads on Android.",
    sections: [
      {
        heading: "About this policy",
        body: "Pabili Po! is a game made with the Godot engine and published by Auguste, the online name of James Raphael Ibay. This policy explains what information the game handles on Android and in the browser, which third-party services are involved, and the choices you have. It covers the game only. This website has its own privacy policy.",
        links: [{ label: "Website privacy policy", href: "/legal/privacy" }],
      },
      {
        heading: "Summary",
        body: "In short:",
        items: [
          "There is no email or password sign-up. You choose a username, and the game creates an anonymous leaderboard account for it.",
          "Your username and leaderboard scores are public to anyone who views the in-game leaderboards.",
          "Your progress, BC (in-game currency), upgrades, and settings are saved on your device. They are not uploaded.",
          "The Android version offers optional rewarded ads from Google AdMob. The browser version does not show ads.",
          "Google and Supabase process some technical information, such as IP addresses, when the game connects to their services. Details are below.",
        ],
      },
      {
        heading: "Information stored on your device",
        body: "The game saves the following locally, in its own app storage (or, in a browser, in that browser's site storage for the game):",
        items: [
          "Progression: completed days, star results, BC balance, equipment and upgrades, and your best Arcade and Unli Days records.",
          "Preferences: language, audio settings, and tutorial progress.",
          "Leaderboard credentials: your username, a public player ID, the anonymous session tokens that keep you signed in to the leaderboard service, and a note of which best scores have already been sent.",
        ],
      },
      {
        heading: "Keeping or losing local data",
        body: "Clearing the game's app data, uninstalling it, or clearing the browser's site data removes this local information. There is no cross-device account recovery, so losing the stored credentials also means losing access to that leaderboard identity. Removing local data does not remove your username or scores from the online leaderboards; see “Your choices and requests” below.",
      },
      {
        heading: "Online leaderboards (Supabase)",
        body: "Online leaderboards are run on Supabase, a hosted database and authentication service. On first launch the game asks you to pick a username (3–20 letters, numbers, spaces, hyphens, or underscores) and to be online once so it can register it. Registration creates an anonymous Supabase Auth account: no email address, password, or real name is requested. If the leaderboard service is temporarily full, the game may let you play offline without registering. After registration, the game works offline, and improved best scores sync the next time you are connected. Viewing the leaderboards needs an internet connection.",
      },
      {
        heading: "What the leaderboards receive and show",
        body: "When the game connects to the leaderboard service, it sends:",
        items: [
          "Your chosen username, which must be unique (names are compared without regard to capitalization).",
          "Your best scores on the seven boards: days cleared and best combo for Arcade Easy, Medium, and Hard, and total Unli Days stars (with days cleared as a tie-breaker). Only improved, non-zero records are sent.",
          "The anonymous session tokens that identify your leaderboard account.",
          "Like any internet connection, your device's IP address. Supabase Auth records an IP address with each sign-in session.",
        ],
      },
      {
        heading: "What is public, and what is not sent",
        body: "Anyone viewing the in-game leaderboards can see usernames, ranks, and scores: the top 50 for each board, plus your own rank when you view it. Your internal account ID is never shown; a separate public player ID is used for rankings. BC balances, upgrades, your save file, and settings are not sent to the leaderboard service.",
      },
      {
        heading: "Leaderboard hosting and storage",
        body: "Pabili Po!'s Supabase project uses Supabase's Singapore region for its primary database. Supabase processes this data as a service provider on my behalf; under its data processing terms, some technical data such as logs may be processed in other locations. Leaderboard accounts, usernames, and scores are kept while the online leaderboards operate, or until you ask me to delete them (see “Your choices and requests”). Please avoid putting personal information, such as your real full name, in your username, because it is public.",
        links: [
          { label: "Supabase Privacy Policy", href: "https://supabase.com/privacy" },
          { label: "Supabase Data Processing Addendum", href: "https://supabase.com/legal/dpa" },
        ],
      },
      {
        heading: "Rewarded ads on Android (Google AdMob)",
        body: "The Google Play Android version uses the Google Mobile Ads SDK (Next-Gen) to offer rewarded ads. Ads play only when you choose to watch one. There are no banner ads, interstitial ads, or ads that start on their own, and no other ad networks are enabled. The rewards are:",
        items: [
          "A 30-second continue: on a regular Unli Days shift, when time runs out before you reach the quota, you can watch an ad for 30 more seconds (once per attempt).",
          "A BC bonus: after a cleared, saved shift, you can watch a separate ad for +50% of that shift's BC payout. BC is in-game currency earned by playing.",
          "A reward is given only after Google's SDK reports that the ad was watched to completion. If you skip, close early, or no ad is available, you can keep playing without the reward.",
        ],
      },
      {
        heading: "What Google's ads SDK collects",
        body: "Pabili Po! does not send your username, scores, or save data to Google. Google's ads SDK collects data on its own when it requests and shows ads. According to Google's current data disclosure for the Google Mobile Ads SDK (Next-Gen), the SDK automatically collects and shares the following for advertising, analytics, and fraud prevention, encrypted in transit:",
        items: [
          "IP address, which may be used to estimate your device's general location. (Pabili Po! does not request the Android location permission.)",
          "Product interactions, such as app launches, taps, and ad video views.",
          "Diagnostic information, such as crash logs, app launch time, hang rate, and energy usage.",
          "Device identifiers: the Android advertising ID, the app set ID, and, if applicable, identifiers for signed-in accounts on the device. The Android version declares the advertising ID permission so ads can work.",
        ],
        links: [
          {
            label: "Google Mobile Ads SDK (Next-Gen) data disclosure",
            href: "https://developers.google.com/admob/android/next-gen/privacy/play-data-disclosure",
          },
          {
            label: "How Google uses information from sites or apps that use its services",
            href: "https://policies.google.com/technologies/partner-sites",
          },
          { label: "Google Privacy Policy", href: "https://policies.google.com/privacy" },
        ],
      },
      {
        heading: "Ad consent and privacy options",
        body: "After you choose a language, the Android version uses Google's User Messaging Platform (UMP) to check whether a consent message is required where you are. If one is required, the game shows Google's consent form, and it only requests ads when your consent status allows it. Where Google requires it, Settings shows an “Ad privacy options” button so you can review or change your choices at any time. Changing your choice clears any ads the game had already loaded.",
      },
      {
        heading: "Browser version",
        body: "The browser version does not include AdMob and does not show ads. It uses the same Supabase leaderboards and on-device saving described above. When you play in a browser on itch.io, itch.io operates that page and handles its own data, such as your IP address and browser type, under its own privacy policy.",
        links: [
          { label: "itch.io Privacy Policy", href: "https://itch.io/docs/legal/privacy-policy" },
        ],
      },
      {
        heading: "What I don't add",
        body: "I have not added separate analytics, crash-reporting, or real-money purchase services to Pabili Po!. Apart from the ads described above, the game does not ask for access to your contacts, photos, camera, microphone, or location. I do not sell your information.",
      },
      {
        heading: "How I use information",
        body: "Leaderboard data is used to run the public leaderboards: reserving unique usernames, storing best scores, and showing rankings. Ad-related data is handled by Google to serve the ads you choose to watch, measure them, and prevent fraud. If you email me, I use your message to reply.",
      },
      {
        heading: "Your choices and requests",
        body: "You can control your information in these ways:",
        items: [
          "Rewarded ads are always optional. You can play without watching any.",
          "On Android, use “Ad privacy options” in Settings (when shown) to change your ad consent choices.",
          "On Android, you can reset or delete your advertising ID in your device's settings.",
          "You can change your username from the leaderboard screen.",
          "You can remove local data by clearing the game's app data, uninstalling it, or clearing the browser's site data.",
          "To request deletion of your anonymous leaderboard account, username, and scores, use the Account & Data Deletion page or email me with your username and the platform you play on. Submitting a username alone does not prove ownership. Because there is no email login, I will ask you to show that the account is yours (for example with a screenshot of your in-game Leaderboards screen) before I delete it. Automatic in-game deletion is not available yet.",
        ],
        links: [
          {
            label: "Pabili Po! Account & Data Deletion",
            href: "/legal/pabili-po-delete-account",
          },
          { label: "contact@imauguste.com", href: "mailto:contact@imauguste.com" },
        ],
      },
      {
        heading: "Children",
        body: "Pabili Po! is intended for players aged 13 and older and is not directed to children under 13. If you believe a child under 13 has registered a username, contact me and I will delete it.",
      },
      {
        heading: "Changes to this policy",
        body: "If Pabili Po!'s data practices change, I will update this page and the date at the top.",
      },
      {
        heading: "Contact",
        body: "For privacy questions or deletion requests about Pabili Po!, use the Account & Data Deletion page or email contact@imauguste.com.",
        links: [
          {
            label: "Pabili Po! Account & Data Deletion",
            href: "/legal/pabili-po-delete-account",
          },
          { label: "contact@imauguste.com", href: "mailto:contact@imauguste.com" },
        ],
      },
    ],
  },
  {
    slug: "licenses",
    title: "Licenses",
    updatedAt: "2026-07-20",
    sections: [
      {
        heading: "itch.io releases",
        body: "Free downloads on itch.io follow the license notes on each itch.io page. Source redistribution, resale of assets, or claiming authorship of my work is not permitted without a written agreement.",
      },
      {
        heading: "Commission licenses",
        body: "Commission ownership and usage rights are defined in the project agreement before work begins. If you need exclusive rights, work-for-hire terms, or engine-specific grants, say so in the inquiry so the quote reflects that.",
      },
      {
        heading: "Site content",
        body: "Screenshots and stills on this site illustrate my work. They are not a license to use those assets in your projects unless you download a related release under its itch.io license or commission equivalent work.",
      },
    ],
  },
];

/**
 * Game/app privacy policies shown on their project pages, keyed by project slug.
 * Kept in code (not the CMS) so the link stays tied to the legal page it points to.
 */
export const projectPrivacyPolicies: Record<string, ProjectLink> = {
  "pabili-po": {
    label: "Pabili Po! Privacy Policy",
    href: "/legal/pabili-po-privacy",
  },
};
