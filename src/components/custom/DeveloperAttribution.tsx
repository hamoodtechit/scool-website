"use client";

import { useSchool } from "@/components/providers/school-provider";
import {
  useGetPublicSettings,
  useGetSchoolProfile,
} from "@/hooks/api/school/useSchoolQueries";

interface DeveloperAttributionProps {
  className?: string;
}

const DEFAULT_DEVELOPER_NAME = "HamoodTech";
const DEFAULT_DEVELOPER_URL = "https://hamoodtech.com/";

export function DeveloperAttribution({ className }: DeveloperAttributionProps) {
  const school = useSchool();
  const { data: profile } = useGetSchoolProfile(school.school_id);
  const { data: publicSettings } = useGetPublicSettings();

  const settingsName = publicSettings?.find((s) => s.key === "developed-by")?.value;
  const settingsUrl = publicSettings?.find((s) => s.key === "developer-url")?.value;

  const rawName = (
    settingsName ??
    profile?.developedBy ??
    school.branding?.developed_by ??
    ""
  ).trim();
  const rawUrl = (
    settingsUrl ??
    profile?.developerUrl ??
    school.branding?.developer_url ??
    ""
  ).trim();

  const hasCustomName = rawName.length > 0;
  const displayName = hasCustomName ? rawName : DEFAULT_DEVELOPER_NAME;
  const candidateUrl = hasCustomName ? rawUrl : rawUrl || DEFAULT_DEVELOPER_URL;

  let href: string | undefined;
  if (candidateUrl) {
    try {
      const parsed = new URL(candidateUrl);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        href = parsed.href;
      }
    } catch {
      // Invalid URL renders as plain text.
    }
  }

  return (
    <p className={className}>
      Developed by{" "}
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-foreground hover:text-primary transition-colors underline-offset-4 hover:underline"
        >
          {displayName}
        </a>
      ) : (
        <span className="font-semibold text-foreground">{displayName}</span>
      )}
    </p>
  );
}
