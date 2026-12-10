import { z } from "zod";

/** Honeypot — must stay empty for real users. */
const honeypotField = z.string();

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  subject: z.string().min(3, "Please add a subject."),
  message: z.string().min(20, "Please include a bit more detail."),
  type: z.literal("contact"),
  website: honeypotField,
});

export const commissionSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  projectType: z.enum(["game", "software", "art", "other"], {
    message: "Select a project type.",
  }),
  budgetRange: z.enum(
    ["under-1k", "1k-5k", "5k-15k", "15k-plus", "undecided"],
    { message: "Select a budget range." },
  ),
  deadline: z.string().optional(),
  brief: z.string().min(40, "Please describe the project in more detail."),
  type: z.literal("commission"),
  website: honeypotField,
});

export type ContactInput = z.infer<typeof contactSchema>;
export type CommissionInput = z.infer<typeof commissionSchema>;

const optionalText = (max: number, message: string) =>
  z
    .string()
    .max(max, message)
    .transform((value) => {
      const trimmed = value.trim();
      return trimmed.length === 0 ? undefined : trimmed;
    });

export const accountDeletionStatuses = [
  "Pending",
  "Verification Required",
  "Verified",
  "Completed",
  "Rejected",
] as const;

export type AccountDeletionStatus = (typeof accountDeletionStatuses)[number];

/** Public Pabili Po! account deletion request. All fields optional except honeypot. */
export const accountDeletionRequestSchema = z
  .object({
    username: optionalText(64, "Username is too long."),
    accountId: optionalText(128, "Account ID is too long."),
    contactEmail: z
      .string()
      .max(254)
      .transform((value) => value.trim())
      .pipe(
        z.union([
          z.literal(""),
          z.string().email("Please enter a valid email, or leave it blank."),
        ]),
      )
      .transform((value) => (value === "" ? undefined : value)),
    additionalInfo: optionalText(2000, "Additional information is too long."),
    verificationCode: optionalText(64, "Verification code is too long."),
    website: honeypotField,
  })
  .superRefine((data, ctx) => {
    const hasSignal = Boolean(
      data.username ||
        data.accountId ||
        data.contactEmail ||
        data.additionalInfo ||
        data.verificationCode,
    );
    if (!hasSignal) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "Please provide a username, account ID, contact email, verification code, or additional information.",
        path: ["additionalInfo"],
      });
    }
  });

/** Form field values before Zod transforms empty strings to undefined. */
export type AccountDeletionRequestFormValues = {
  username: string;
  accountId: string;
  contactEmail: string;
  additionalInfo: string;
  verificationCode: string;
  website: string;
};

export type AccountDeletionRequestInput = z.output<
  typeof accountDeletionRequestSchema
>;

export const accountDeletionStatusSchema = z.object({
  status: z.enum(accountDeletionStatuses),
  adminNotes: z.string().max(4000).optional(),
});
