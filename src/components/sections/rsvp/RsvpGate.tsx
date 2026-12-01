"use client";

import { type ReactNode, useEffect, useState } from "react";

// The page is built once (static), so whether replies are closed is checked again in the guest's browser:
// after the deadline the closed note shows, even if the site was published before it.
export function RsvpGate({
  closesAt,
  closedAtBuild,
  closed,
  children,
}: {
  closesAt: number;
  closedAtBuild: boolean;
  closed: ReactNode;
  children: ReactNode;
}) {
  const [isClosed, setClosed] = useState(closedAtBuild);
  useEffect(() => setClosed(Date.now() > closesAt), [closesAt]);
  return isClosed ? closed : children;
}
