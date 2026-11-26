import { useSyncExternalStore } from 'react'

const mobileQuery = '(max-width: 768px)'
const tabletQuery = '(max-width: 1365px)'

function subscribe(onChange: () => void) {
  const queries = [window.matchMedia(mobileQuery), window.matchMedia(tabletQuery)]
  queries.forEach(query => query.addEventListener('change', onChange))
  return () => { queries.forEach(query => query.removeEventListener('change', onChange)) }
}

/** 0 сохраняет desktop-строку; телефон — одна колонка, планшет — три. */
export function useLifecycleMapLayout(): 0 | 1 | 3 {
  return useSyncExternalStore(subscribe,
    () => window.matchMedia(mobileQuery).matches ? 1 : window.matchMedia(tabletQuery).matches ? 3 : 0,
    () => 0)
}
