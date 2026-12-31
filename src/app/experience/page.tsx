import { ExperienceClient } from "@/components/experience/experience-client";
import { PageHeader } from "@/components/os/page-header";

export default function ExperiencePage() {
  return (
    <div>
      <PageHeader
        code="01"
        pathLabel="EXPERIENCE"
        title="Experience Dossier"
        subtitle="Early startup UI/UX design experience during the first year of BCA and practical website development for local businesses — documented transparently without fabricated claims."
        badge="VERIFIED STRUCTURE"
      />
      <ExperienceClient />
    </div>
  );
}
