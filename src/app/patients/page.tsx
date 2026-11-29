import type { Metadata } from "next";
import { PatientsHero } from "@/components/patients/PatientsHero";
import { PatientsSafety } from "@/components/patients/PatientsSafety";
import { PatientsSteps } from "@/components/patients/PatientsSteps";

export const metadata: Metadata = {
  title: "Пацієнтам і родичам",
  description: "З чого почати реабілітацію.",
};

export default function PatientsPage() {
  return (
    <main>
      <PatientsHero />
      <PatientsSteps />
      <PatientsSafety />
    </main>
  );
}

