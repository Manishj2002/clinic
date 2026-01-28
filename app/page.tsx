// app/page.tsx
import DentalClinic from "./DentalClinic/page";
import { clinicConfig } from "./config/clinicConfig";

export const metadata = {
  title: `${clinicConfig.name} | Best Dentist in ${clinicConfig.city}`,
  description: `${clinicConfig.name} provides gentle and affordable dental care in ${clinicConfig.city}. Book your appointment today.`,
};

export default function Page() {
  return <DentalClinic />;
}
