import type { Author } from "@/lib/blog/types";
import { SITE } from "@/lib/site-config";

export const AUTHORS: Record<string, Author> = {
  team: {
    id: "team",
    name: SITE.authorName,
    type: "Organization",
    role: "Editorial team",
    bio: "The FileShrinking team builds privacy-first, browser-based file tools. We write about image, video, audio and document compression to help you ship smaller files without giving up quality — or your privacy.",
  },
};

export function getAuthor(id: string): Author {
  // Posts that reference a legacy placeholder ID use the site byline.
  return AUTHORS[id] ?? AUTHORS.team;
}
