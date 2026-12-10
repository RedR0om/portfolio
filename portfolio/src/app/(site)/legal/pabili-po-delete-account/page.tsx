import type { Metadata } from "next";
import Link from "next/link";
import { AccountDeletionForm } from "@/components/forms/account-deletion-form";

export const metadata: Metadata = {
  title: "Pabili Po! — Account & Data Deletion",
  description:
    "Request deletion of your Pabili Po! anonymous leaderboard account and associated data. Published by Auguste.",
  robots: { index: true, follow: true },
};

const linkClass = "text-accent hover:text-accent-hover";

export default function PabiliPoDeleteAccountPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8 lg:py-24">
      <p className="text-xs uppercase tracking-[0.2em] text-foreground-subtle">
        Legal · Pabili Po!
      </p>
      <h1 className="mt-4 font-display text-4xl tracking-tight text-foreground">
        Pabili Po! — Account & Data Deletion
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
        Pabili Po! is a game published by Auguste (James Raphael Ibay). This
        page explains how to request deletion of an anonymous game account and
        related personal data. No website login is required.
      </p>

      <div className="mt-12 space-y-10">
        <section className="space-y-3">
          <h2 className="text-xl text-foreground">About account deletion</h2>
          <p className="text-sm leading-relaxed text-foreground-muted">
            Pabili Po! uses anonymous accounts for features such as online
            leaderboards. There is no email or password sign-up in the game. You
            can request deletion of your anonymous account and the personal data
            associated with it.
          </p>
          <p className="text-sm leading-relaxed text-foreground-muted">
            Automatic in-game deletion is not available yet. Submitting this
            form creates a deletion request for review. It does not delete your
            account immediately.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl text-foreground">What data will be deleted?</h2>
          <p className="text-sm leading-relaxed text-foreground-muted">
            After ownership is verified, a completed request covers:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground-muted marker:text-foreground-subtle">
            <li>The player&apos;s Supabase anonymous authentication account</li>
            <li>Associated leaderboard records and scores</li>
            <li>The player&apos;s leaderboard username</li>
            <li>
              Other personal data associated with that account, where applicable
            </li>
          </ul>
          <p className="text-sm leading-relaxed text-foreground-muted">
            Locally stored game progress (saves, BC, upgrades, settings, and
            local credentials) is managed separately on your device. Clearing
            app data, uninstalling the game, or clearing browser site data
            removes local data. Removing local data does not remove online
            leaderboard records by itself.
          </p>
          <p className="text-sm leading-relaxed text-foreground-muted">
            Retention exceptions: short-lived technical logs held by service
            providers (such as Supabase or email delivery) may remain for a
            limited time under their systems. Ad-related data collected by
            Google AdMob on Android is controlled by Google and your device ad
            settings, not by this deletion request. I may keep minimal records of
            the deletion request itself (for example, that a request was made and
            completed) as needed for security, fraud prevention, or legal
            compliance.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl text-foreground">How to request deletion</h2>
          <p className="text-sm leading-relaxed text-foreground-muted">
            Use the form below, or email{" "}
            <a className={linkClass} href="mailto:contact@imauguste.com">
              contact@imauguste.com
            </a>{" "}
            with your username and the platform you play on.
          </p>
          <p className="text-sm leading-relaxed text-foreground-muted">
            Providing a username or account ID alone does not prove ownership.
            Requests are verified before any account data is deleted. In a
            future update, the game may generate a one-time verification code
            from an authenticated session; that field is optional today.
          </p>
        </section>

        <section className="space-y-4 border-t border-border pt-10">
          <h2 className="text-xl text-foreground">Deletion request form</h2>
          <AccountDeletionForm />
        </section>

        <section className="space-y-3">
          <h2 className="text-xl text-foreground">Processing requests</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground-muted marker:text-foreground-subtle">
            <li>
              Account deletion requests are reviewed for ownership verification.
            </li>
            <li>
              You may need to provide proof of access to your anonymous game
              account (for example, a screenshot of your in-game Leaderboards
              screen showing the username).
            </li>
            <li>
              Once verified, account data is deleted in accordance with the{" "}
              <Link
                href="/legal/pabili-po-privacy"
                className={linkClass}
              >
                Pabili Po! Privacy Policy
              </Link>{" "}
              and applicable legal requirements.
            </li>
            <li>
              You will be informed of the outcome when a contact method is
              available.
            </li>
          </ul>
        </section>

        <section className="space-y-3 border-t border-border pt-10">
          <h2 className="text-xl text-foreground">Related</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/legal/pabili-po-privacy" className={linkClass}>
                Pabili Po! Privacy Policy
              </Link>
            </li>
            <li>
              <a className={linkClass} href="mailto:contact@imauguste.com">
                contact@imauguste.com
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
