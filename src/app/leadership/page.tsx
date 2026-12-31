import { LeadershipClient } from "@/components/leadership/leadership-client";
import { PageHeader } from "@/components/os/page-header";

export default function LeadershipPage() {
  return (
    <div>
      <PageHeader
        code="03"
        pathLabel="LEADERSHIP"
        title="Rotaract Leadership Timeline"
        subtitle="Animated progression tracking responsibility, teamwork, communication, and organisational growth from Rotaractor to International Service Director (ISD) to Secretary."
        badge="PROGRESSION TIMELINE"
      />
      <LeadershipClient />
    </div>
  );
}
