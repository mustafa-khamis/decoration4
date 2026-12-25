import { useState } from 'react'

// Shows `src`, and swaps to `fallback` once if `src` is missing or fails to load.
export function SmartImage({ src, fallback, alt, className, loading = 'lazy', ...rest }) {
  const initial = src || fallback
  const [state, setState] = useState({ key: initial, current: initial })
  const current = state.key === initial ? state.current : initial

  return (
    <img
      {...rest}
      className={className}
      src={current}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => {
        if (fallback && current !== fallback) setState({ key: initial, current: fallback })
      }}
    />
  )
}
