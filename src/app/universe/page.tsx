import { PageHeader } from "@/components/os/page-header";
import { UniverseClient } from "@/components/universe/universe-client";

export default function UniversePage() {
  return (
    <div>
      <PageHeader
        code="05"
        pathLabel="UNIVERSE"
        title="The Technology Universe"
        subtitle="Explore two cleanly separated systems: my honest personal technical profile and a 28-domain interactive global technology map with architecture diagrams and learning paths."
        badge="DUAL SYSTEM"
      />
      <UniverseClient />
    </div>
  );
}
