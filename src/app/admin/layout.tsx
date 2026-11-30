import type { Metadata } from "next";
import { getSession } from "@/lib/auth/session";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Admin Dashboard — Vijay Narasingam",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    return <>{children}</>;
  }

  return (
    <AdminShell
      displayName={session.admin.displayName}
      username={session.admin.username}
    >
      {children}
    </AdminShell>
  );
}
