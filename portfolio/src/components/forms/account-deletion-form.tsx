"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  accountDeletionRequestSchema,
  type AccountDeletionRequestFormValues,
  type AccountDeletionRequestInput,
} from "@/lib/validations/forms";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const blankForm: AccountDeletionRequestFormValues = {
  username: "",
  accountId: "",
  contactEmail: "",
  additionalInfo: "",
  verificationCode: "",
  website: "",
};

export function AccountDeletionForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<
    AccountDeletionRequestFormValues,
    unknown,
    AccountDeletionRequestInput
  >({
    resolver: zodResolver(accountDeletionRequestSchema),
    defaultValues: blankForm,
  });

  async function onSubmit(data: AccountDeletionRequestInput) {
    setStatus("loading");
    setErrorMessage(null);
    try {
      const res = await fetch("/api/pabili-po/delete-account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => null)) as {
        error?: string;
        reference?: string;
      } | null;
      if (!res.ok) {
        throw new Error(body?.error ?? "Something went wrong.");
      }
      setReference(body?.reference ?? null);
      setStatus("success");
      reset(blankForm);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Unable to submit request.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className="border border-border bg-background-elevated p-8"
        role="status"
      >
        <h3 className="font-display text-2xl text-foreground">
          Request received
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
          Your deletion request has been submitted. It is not completed yet.
          Ownership must be verified before any account data is deleted.
          {reference
            ? ` Keep this reference if you contact me later: ${reference}.`
            : null}
        </p>
        <Button
          type="button"
          variant="secondary"
          className="mt-6"
          onClick={() => {
            setStatus("idle");
            setReference(null);
          }}
        >
          Submit another request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative space-y-6"
      noValidate
    >
      <div
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="deletion-website">Website</label>
        <input
          id="deletion-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="deletion-username">
            Leaderboard username{" "}
            <span className="text-foreground-subtle">(optional)</span>
          </Label>
          <Input
            id="deletion-username"
            autoComplete="off"
            {...register("username")}
          />
          {errors.username ? (
            <p className="text-xs text-danger">{errors.username.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="deletion-account-id">
            Account ID{" "}
            <span className="text-foreground-subtle">(optional)</span>
          </Label>
          <Input
            id="deletion-account-id"
            autoComplete="off"
            {...register("accountId")}
          />
          {errors.accountId ? (
            <p className="text-xs text-danger">{errors.accountId.message}</p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="deletion-email">
          Contact email for follow-up{" "}
          <span className="text-foreground-subtle">(optional)</span>
        </Label>
        <Input
          id="deletion-email"
          type="email"
          autoComplete="email"
          {...register("contactEmail")}
        />
        <p className="text-xs text-foreground-subtle">
          Not required to submit. If you leave it blank, I may not be able to
          confirm the outcome with you.
        </p>
        {errors.contactEmail ? (
          <p className="text-xs text-danger">{errors.contactEmail.message}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="deletion-code">
          One-time verification code{" "}
          <span className="text-foreground-subtle">(optional)</span>
        </Label>
        <Input
          id="deletion-code"
          autoComplete="off"
          {...register("verificationCode")}
        />
        <p className="text-xs text-foreground-subtle">
          For a future in-game flow. The game does not generate these codes yet.
        </p>
        {errors.verificationCode ? (
          <p className="text-xs text-danger">
            {errors.verificationCode.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="deletion-info">
          Additional information{" "}
          <span className="text-foreground-subtle">(optional)</span>
        </Label>
        <Textarea
          id="deletion-info"
          rows={5}
          {...register("additionalInfo")}
        />
        <p className="text-xs text-foreground-subtle">
          Platform (Android / browser), anything that helps identify the
          account, or how you prefer to verify ownership.
        </p>
        {errors.additionalInfo ? (
          <p className="text-xs text-danger">{errors.additionalInfo.message}</p>
        ) : null}
      </div>

      {status === "error" && errorMessage ? (
        <p className="text-sm text-danger" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <Button type="submit" size="lg" disabled={status === "loading"}>
        {status === "loading" ? "Submitting…" : "Request Account Deletion"}
      </Button>
    </form>
  );
}
