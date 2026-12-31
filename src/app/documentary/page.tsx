import { Suspense } from "react";
import { DocumentaryClient } from "@/components/documentary/documentary-client";
import { PageHeader } from "@/components/os/page-header";

export default function DocumentaryPage() {
  return (
    <div>
      <PageHeader
        code="06"
        pathLabel="DOCUMENTARY"
        title="Interactive Documentary Studio"
        subtitle="Animated visual explainers breaking down 11 core technology concepts step by step — plus a separate animated timeline documentary of SWATI GRH3's education, experience, speaking, and leadership."
        accent="amber"
        badge="MOTION EXPLAINER STUDIO"
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-[1440px] px-6 py-12 font-mono text-xs text-os-text-muted">
            Loading Documentary Studio...
          </div>
        }
      >
        <DocumentaryClient />
      </Suspense>
    </div>
  );
}
