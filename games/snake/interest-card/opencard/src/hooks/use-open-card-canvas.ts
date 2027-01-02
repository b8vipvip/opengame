import { useRef, useState } from 'react'
import { useCardTaro, useReady, useDidShow, useDidHide, useUnload } from '@tarojs/taro'

type CanvasInfo = { node: any; width: number; height: number }
type Mount = (taro: any, info: CanvasInfo) => (() => void) | void

export function useOpenCardCanvas(selector: string, mount: Mount) {
  const api = useRef<any>(undefined)
  const ready = useRef(false)
  const active = useRef(false)
  const cleanup = useRef<(() => void) | undefined>(undefined)
  const mountRef = useRef(mount)
  const [failed, setFailed] = useState(false)
  mountRef.current = mount
  const release = () => { const stop = cleanup.current; cleanup.current = undefined; stop?.() }
  const start = () => {
    const taro = api.current
    if (!taro || !ready.current || !active.current || cleanup.current) return
    setFailed(false)
    let timer: ReturnType<typeof setTimeout> | undefined
    let observer: any
    let waiting = false
    let observerAttempted = false
    const cancel = () => { if (timer) clearTimeout(timer); observer?.disconnect?.() }
    cleanup.current = cancel
    const query = (misses = 0) => {
      if (cleanup.current !== cancel) return
      waiting = false
      if (timer) clearTimeout(timer)
      const id = setTimeout(() => { if (cleanup.current !== cancel || timer !== id) return; if (misses < 5) query(misses + 1); else { release(); setFailed(true) } }, 200)
      timer = id
      const q = taro.createSelectorQuery()
      q.select(selector).fields({ node: true, rect: true, size: true })
      q.exec((results: any[]) => {
        if (cleanup.current !== cancel || timer !== id) return
        const info = results?.[0] as CanvasInfo | undefined
        if (!info?.node) return
        if (!(info.width > 0 && info.height > 0)) {
          clearTimeout(id); waiting = true
          const next = setTimeout(() => { if (timer === next) query() }, 1000); timer = next
          if (!observerAttempted) { observerAttempted = true; try { observer = taro.createIntersectionObserver?.({ thresholds: [0, 0.01] }); observer?.relativeToViewport?.(); observer?.observe?.(selector, ({ intersectionRatio = 0 }: any) => { if (waiting && intersectionRatio > 0) query() }) } catch { /* older hosts use timed size checks */ } }
          return
        }
        clearTimeout(id); observer?.disconnect?.()
        cleanup.current = mountRef.current(taro, info) || (() => {})
      })
    }
    query()
  }
  const hide = () => { active.current = false; release() }
  useCardTaro((taro) => { api.current = taro; start(); return () => { api.current = undefined; release() } })
  useReady(() => { ready.current = true; start() })
  useDidShow(() => { active.current = true; start() })
  useDidHide(hide)
  useUnload(hide)
  return { failed, retry: start }
}
