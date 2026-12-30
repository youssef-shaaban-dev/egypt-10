import type { Metadata } from "next";
import { TERMS_AND_CONDITIONS } from "@/data/policies";
import { PolicyDocument } from "@/components/ui/PolicyDocument";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: TERMS_AND_CONDITIONS.summary,
};

export default function TermsAndConditionsPage() {
  return <PolicyDocument policy={TERMS_AND_CONDITIONS} />;
}
