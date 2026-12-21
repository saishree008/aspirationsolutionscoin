import type { Metadata } from "next";
import { ServicesPage } from "@/components/services/ServicesPage";

export const metadata: Metadata = {
  title: "Services | Aspiration Solutions",
  description: "Corporate training, Tally Prime and ERP setup, websites and software for businesses.",
};

export default function Page() {
  return <ServicesPage />;
}
