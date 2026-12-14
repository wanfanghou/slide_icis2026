declare module '@slidev/client' {
  import type { ComputedRef } from 'vue'

  export function useSlideContext(): {
    $clicks: ComputedRef<number>
    $page: ComputedRef<number>
    $renderContext: ComputedRef<string>
  }
  export function useNav(): {
    slides: ComputedRef<Array<Record<string, any>>>
    currentSlideNo: ComputedRef<number>
    go: (no: number) => void
  }
}
