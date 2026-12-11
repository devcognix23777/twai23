import { cn } from "@/components/ui/cn";

export function LegalFooter({ className }: { className?: string }) {
  return (
    <footer className={cn("border-t border-line px-4 py-6 text-[12px] leading-relaxed text-fg-muted sm:px-6 lg:px-8", className)} aria-label="Legal">
      <p>
        <strong className="font-semibold text-fg-secondary">Not investment advice.</strong> TradingWave AI is a research and
        paper-trading tool. Backtests and paper results are hypothetical and do not guarantee future returns. Live execution
        requires your own broker account and API credentials. Algorithmic orders in Indian markets are subject to SEBI
        regulations on retail algo trading and your broker&apos;s approval. Crypto data: Binance public market data. FX: ECB
        reference rates (daily, not tradable).
      </p>
    </footer>
  );
}
