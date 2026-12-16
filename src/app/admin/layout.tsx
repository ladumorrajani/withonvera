import { Suspense } from "react";
import AdminLayoutClient from "./layout-client";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
      <AdminLayoutClient>{children}</AdminLayoutClient>
    </Suspense>
  );
}
