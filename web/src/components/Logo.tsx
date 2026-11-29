import { cn } from '@/lib/utils'

// The fleet mark: three sails on a wave in a navy tile.
// Copied to public/brand by web/scripts/brand-assets.mjs from docs/brand/fleetpocket-mark.svg.
export function Logo({ className }: { className?: string }) {
  return <img src="/brand/mark.svg" alt="" aria-hidden="true" width={64} height={64} className={cn('block shrink-0', className)} />
}
