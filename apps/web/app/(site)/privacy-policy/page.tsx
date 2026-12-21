import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { privacyPolicy } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy Policy | Aspiration Solutions",
};

// Linked only from the footer (Saishree 2026-12-21).
export default function Page() {
  return <LegalPage doc={privacyPolicy} />;
}
