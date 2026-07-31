import { LEGAL_PUBLISHER } from "@/lib/legal";

export function PostalAddress() {
  return (
    <p>
      {LEGAL_PUBLISHER.name}
      <br />
      {LEGAL_PUBLISHER.locality}
      <br />
      {LEGAL_PUBLISHER.country}
    </p>
  );
}
