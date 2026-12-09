export function checkoutHref(options: {
  packageId: string;
  patientId?: string;
  intent?: "adopt" | "gift" | "friend";
}) {
  const params = new URLSearchParams();
  params.set("package", options.packageId);
  if (options.patientId) params.set("patient", options.patientId);
  if (options.intent) params.set("intent", options.intent);
  return `/checkout?${params.toString()}`;
}
