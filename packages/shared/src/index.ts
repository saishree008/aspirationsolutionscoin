// Shared by apps/web, apps/api and the future React Native app.
// Keep this package free of framework code (no React, no NestJS).

export const siteName = "Aspiration Solutions";

/** Admin panel roles (see docs/architecture.md). */
export const Roles = ["SUPER_ADMIN", "ADMIN", "CONTENT_EDITOR"] as const;
export type Role = (typeof Roles)[number];

/** Enquiry pipeline statuses. */
export const EnquiryStatuses = [
  "NEW",
  "CONTACTED",
  "FOLLOW_UP",
  "CONVERTED",
  "CLOSED",
] as const;
export type EnquiryStatus = (typeof EnquiryStatuses)[number];
