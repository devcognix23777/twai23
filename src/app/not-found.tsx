import Link from "next/link";
import { StateView } from "@/components/ui";

export default function NotFound() {
  return (
    <main id="main" className="container-site flex min-h-dvh items-center justify-center py-16">
      <div className="max-w-xl">
        <h1 className="sr-only">Not found</h1>
        <StateView
          state="empty"
          title="Page not found"
          description="That route or symbol does not exist."
          action={
            <>
              <Link href="/terminal" className="inline-flex h-10 items-center rounded-pill bg-surface-inverse px-5 text-sm font-medium text-fg-inverse">
                Open the terminal
              </Link>
              <Link href="/" className="inline-flex h-10 items-center rounded-pill border border-line-strong px-5 text-sm font-medium text-fg">
                Home
              </Link>
            </>
          }
        />
      </div>
    </main>
  );
}
