"use client";

import { trackSkoolCheckout } from "@/components/analytics/facebook-pixel";

const SKOOL_URL = "https://www.skool.com/second-life-lab-6495/about";

export function SkoolCheckoutLink({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={SKOOL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => trackSkoolCheckout()}
    >
      {children}
    </a>
  );
}
