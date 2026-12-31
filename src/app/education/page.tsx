import { EducationClient } from "@/components/education/education-client";
import { PageHeader } from "@/components/os/page-header";

export default function EducationPage() {
  return (
    <div>
      <PageHeader
        code="04"
        pathLabel="EDUCATION"
        title="Education Matrix"
        subtitle="Academic milestones spanning Gadag and Bangalore — progressing from school foundations to pre-university studies and Bachelor of Computer Applications."
        badge="ACADEMIC PATH"
      />
      <EducationClient />
    </div>
  );
}
