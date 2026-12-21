import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { termsAndConditions } from "@/content/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions | Aspiration Solutions",
};

// Linked only from the footer (Saishree 2026-12-21).
export default function Page() {
  return <LegalPage doc={termsAndConditions} />;
}
