import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MentorMatch | Peer mentorship in real time",
  description:
    "Find peers by skill, send a mentorship request, schedule a session, and learn together in chat or video.",
  openGraph: {
    title: "MentorMatch | Peer mentorship in real time",
    description:
      "Find peers by skill, send a mentorship request, schedule a session, and learn together in chat or video.",
    siteName: "MentorMatch",
    type: "website",
  },
};

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
