import type { Metadata } from "next";
import { PRIVACY_POLICY } from "@/data/policies";
import { PolicyDocument } from "@/components/ui/PolicyDocument";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: PRIVACY_POLICY.summary,
};

export default function PrivacyPolicyPage() {
  return <PolicyDocument policy={PRIVACY_POLICY} />;
}
