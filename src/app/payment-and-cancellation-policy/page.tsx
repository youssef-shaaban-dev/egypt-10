import type { Metadata } from "next";
import { PAYMENT_AND_CANCELLATION_POLICY } from "@/data/policies";
import { PolicyDocument } from "@/components/ui/PolicyDocument";

export const metadata: Metadata = {
  title: "Payment & Cancellation Policy",
  description: PAYMENT_AND_CANCELLATION_POLICY.summary,
};

export default function PaymentAndCancellationPage() {
  return <PolicyDocument policy={PAYMENT_AND_CANCELLATION_POLICY} />;
}
