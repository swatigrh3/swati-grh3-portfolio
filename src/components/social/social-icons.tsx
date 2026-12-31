"use client";

import type { SocialPlatformId } from "@/data/social";
import { cn } from "@/lib/utils";

export function SocialIcon({
  platform,
  className,
}: {
  platform: SocialPlatformId;
  className?: string;
}) {
  switch (platform) {
    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn("h-5 w-5 transition-transform duration-300 group-hover:scale-110", className)}
          aria-hidden="true"
        >
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3" />
          <path d="M15 22v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19.5 4.77 5.07 5.07 0 0 0 19.41 1S18.23.65 15.5 2.48a13.38 13.38 0 0 0-7 0C5.77.65 4.59 1 4.59 1A5.07 5.07 0 0 0 4.5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8.5 18.13V22" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn("h-5 w-5 transition-transform duration-300 group-hover:scale-110", className)}
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="2" />
          <path d="M7.5 10.5v6" />
          <circle cx="7.5" cy="7.5" r="0.8" fill="currentColor" stroke="none" />
          <path d="M11.5 16.5v-3.5a2.5 2.5 0 0 1 5 0v3.5" />
          <path d="M11.5 10.5v6" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn("h-5 w-5 transition-transform duration-300 group-hover:scale-110", className)}
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "email":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn("h-5 w-5 transition-transform duration-300 group-hover:scale-110", className)}
          aria-hidden="true"
        >
          <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
  }
}
