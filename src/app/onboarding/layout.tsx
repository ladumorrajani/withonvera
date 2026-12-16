import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Onboarding | Onvera",
  description: "Complete your business verification",
};

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
