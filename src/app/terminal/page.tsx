import { PageHeader } from "@/components/os/page-header";
import { TerminalConsole } from "@/components/os/terminal-console";

export default function TerminalPage() {
  return (
    <div>
      <PageHeader
        code="07"
        pathLabel="TERMINAL"
        title="System Console"
        subtitle="Full-screen interactive command shell for navigating SWATI GRH3, querying the 28-domain universe, controlling the procedural synth deck, and inspecting identity records."
        badge="LIVE CLI"
      />
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
        <TerminalConsole fullScreen />
      </div>
    </div>
  );
}
