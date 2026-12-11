/** Re-mounts on every in-app navigation: a short fade/slide in (transform + opacity only, instant under reduced motion). */
export default function AppTemplate({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
