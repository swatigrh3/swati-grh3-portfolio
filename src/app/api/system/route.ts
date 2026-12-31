import { NextResponse } from "next/server";
import { DOCUMENTARY_EPISODES, PERSONAL_DOCUMENTARY_CHAPTERS } from "@/data/documentary";
import { IDENTITY } from "@/data/profile";
import { OS_ROUTES } from "@/data/routes";
import { TECH_UNIVERSE } from "@/data/universe";

export async function GET() {
  return NextResponse.json({
    system: IDENTITY.brand,
    tagline: IDENTITY.tagline,
    integrityPolicy: "zero-fabrication",
    counts: {
      routes: OS_ROUTES.length,
      technologyDomains: TECH_UNIVERSE.length,
      technicalDocumentaries: DOCUMENTARY_EPISODES.length,
      personalChapters: PERSONAL_DOCUMENTARY_CHAPTERS.length,
    },
    routes: OS_ROUTES.map((r) => ({ path: r.path, code: r.code, label: r.label })),
  });
}
