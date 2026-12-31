import { PageHeader } from "@/components/os/page-header";
import { ConnectClient } from "@/components/social/connect-client";
import { CONNECT_COPY } from "@/data/social";

export default function ConnectPage() {
  return (
    <div>
      <PageHeader
        code="08"
        pathLabel="CONNECT"
        title={CONNECT_COPY.headline}
        subtitle={CONNECT_COPY.supportingText}
        badge="VERIFIED CHANNELS"
      />
      <ConnectClient />
    </div>
  );
}
