import { LegalFooter } from "@/components/shell/LegalFooter";
import { MobileNav } from "@/components/shell/MobileNav";
import { Sidebar } from "@/components/shell/Sidebar";
import { Topbar } from "@/components/shell/Topbar";

/** The terminal shell: sidebar (tablet+), topbar, page content, legal footer, bottom nav (phones). */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="app-root" className="relative flex min-h-dvh">
      <div className="aurora pointer-events-none fixed inset-0 -z-10" aria-hidden />
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main id="main" tabIndex={-1} className="flex-1 px-3 pb-8 pt-5 outline-none sm:px-6 lg:px-8">
          {children}
        </main>
        <div className="pb-bottomnav md:pb-0">
          <LegalFooter />
        </div>
      </div>
      <MobileNav />
    </div>
  );
}
