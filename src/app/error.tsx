"use client";
import { Button, StateView } from "@/components/ui";

export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="container-site flex min-h-dvh items-center justify-center py-16">
      <div className="max-w-xl">
        <StateView state="error" title="This page crashed" description={error.message} action={<Button onClick={reset}>Try again</Button>} />
      </div>
    </main>
  );
}
