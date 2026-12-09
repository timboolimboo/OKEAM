import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutDetails } from "@/components/CheckoutDetails";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Placeholder checkout. Payments are not connected yet.",
};

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <Container className="py-20">
          <p className="text-neutral-700">Loading checkout…</p>
        </Container>
      }
    >
      <CheckoutDetails />
    </Suspense>
  );
}
