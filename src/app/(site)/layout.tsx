/** Public site: its own minimal nav and footer live in the page. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="app-root" className="relative min-h-dvh overflow-x-clip">
      {children}
    </div>
  );
}
