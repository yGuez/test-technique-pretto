import { Rate } from "@/lib/types";

export default function RateElement({ rate, date }: Rate) {
  return (
    <div>
      <div>{rate}</div>
      <div>{new Date(date).toLocaleDateString("fr-FR")}</div>
    </div>
  );
}
