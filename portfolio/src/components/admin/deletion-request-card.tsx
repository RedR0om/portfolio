"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  accountDeletionStatuses,
  type AccountDeletionStatus,
} from "@/lib/validations/forms";

export type DeletionRequestRow = {
  id: string;
  game: string;
  username: string | null;
  accountId: string | null;
  contactEmail: string | null;
  additionalInfo: string | null;
  verificationCode: string | null;
  status: string;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
};

type Props = {
  request: DeletionRequestRow;
};

export function DeletionRequestCard({ request }: Props) {
  const router = useRouter();
  const [status, setStatus] = useState<AccountDeletionStatus>(
    (accountDeletionStatuses.includes(request.status as AccountDeletionStatus)
      ? request.status
      : "Pending") as AccountDeletionStatus,
  );
  const [adminNotes, setAdminNotes] = useState(request.adminNotes ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save() {
    setSaving(true);
    setError(null);
    const res = await fetch(
      `/api/cms/account-deletion-requests/${request.id}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, adminNotes }),
      },
    );
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      setError(body?.error ?? "Update failed.");
      setSaving(false);
      return;
    }
    setSaving(false);
    router.refresh();
  }

  return (
    <li className="space-y-4 py-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-lg text-foreground">
            {request.username ?? "(no username)"}
          </p>
          <p className="text-xs text-foreground-subtle">
            {request.id} · {new Date(request.createdAt).toLocaleString()}
          </p>
        </div>
        <p className="text-sm text-accent">{request.status}</p>
      </div>

      <dl className="grid gap-2 text-sm text-foreground-muted sm:grid-cols-2">
        <div>
          <dt className="text-xs uppercase tracking-[0.16em] text-foreground-subtle">
            Account ID
          </dt>
          <dd className="mt-1 break-all">{request.accountId ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.16em] text-foreground-subtle">
            Contact email
          </dt>
          <dd className="mt-1 break-all">{request.contactEmail ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.16em] text-foreground-subtle">
            Verification code
          </dt>
          <dd className="mt-1 break-all">
            {request.verificationCode ?? "—"}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs uppercase tracking-[0.16em] text-foreground-subtle">
            Additional info
          </dt>
          <dd className="mt-1 whitespace-pre-wrap">
            {request.additionalInfo ?? "—"}
          </dd>
        </div>
      </dl>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`status-${request.id}`}>Status</Label>
          <select
            id={`status-${request.id}`}
            className="w-full border border-border bg-background px-3 py-2 text-sm text-foreground"
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as AccountDeletionStatus)
            }
          >
            {accountDeletionStatuses.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor={`notes-${request.id}`}>Admin notes</Label>
          <Textarea
            id={`notes-${request.id}`}
            rows={3}
            value={adminNotes}
            onChange={(e) => setAdminNotes(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button type="button" onClick={save} disabled={saving}>
          {saving ? "Saving…" : "Update status"}
        </Button>
        {error ? <p className="text-sm text-danger">{error}</p> : null}
      </div>
    </li>
  );
}
