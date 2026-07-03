import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get Started | Campus Brain",
};

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-xl">{children}</div>
      </main>
    </div>
  );
}
