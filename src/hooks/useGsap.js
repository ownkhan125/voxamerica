'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

export function useGsap(setup, deps = []) {
  const scope = useRef(null)

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => setup(scope.current), scope)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return scope
}
