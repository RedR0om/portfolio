import {
  DeletionRequestCard,
  type DeletionRequestRow,
} from "@/components/admin/deletion-request-card";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export const metadata = {
  title: "Account deletions — Tagapangasiwa",
  robots: { index: false, follow: false },
};

export default async function AdminDeletionRequestsPage() {
  const rows = isDatabaseConfigured()
    ? await prisma.accountDeletionRequest.findMany({
        orderBy: { createdAt: "desc" },
        take: 200,
      })
    : [];

  const requests: DeletionRequestRow[] = rows.map((row) => ({
    id: row.id,
    game: row.game,
    username: row.username,
    accountId: row.accountId,
    contactEmail: row.contactEmail,
    additionalInfo: row.additionalInfo,
    verificationCode: row.verificationCode,
    status: row.status,
    adminNotes: row.adminNotes,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }));

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-4xl text-foreground">
          Account deletions
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-foreground-muted">
          Pabili Po! deletion requests from the public form. Updating status here
          does not delete Supabase data — verify ownership, then delete in
          Supabase manually (or via a future secure game-backed endpoint).
        </p>
      </div>

      {requests.length === 0 ? (
        <p className="text-sm text-foreground-muted">
          No deletion requests yet
          {!isDatabaseConfigured() ? " (database not configured)." : "."}
        </p>
      ) : (
        <ul className="divide-y divide-border border-t border-border">
          {requests.map((request) => (
            <DeletionRequestCard key={request.id} request={request} />
          ))}
        </ul>
      )}
    </div>
  );
}
