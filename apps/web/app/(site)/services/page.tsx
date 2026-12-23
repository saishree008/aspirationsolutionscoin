import type { Metadata } from "next";
import { ServicesPage } from "@/components/services/ServicesPage";

export const metadata: Metadata = {
  title: "Services | Aspiration Solutions",
  description: "Tally sales, support, customisation, integration and cloud access from a Tally certified dealer, plus corporate training for your staff.",
};

export default function Page() {
  return <ServicesPage />;
}
