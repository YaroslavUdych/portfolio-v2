import { useEffect, useState } from 'react'

export const useScreenBreakpoint = (threshold: number): boolean => {
  const [isAboveThreshold, setIsAboveThreshold] = useState(false)

  useEffect(() => {
    const checkScreenSize = () => setIsAboveThreshold(window.innerWidth <= threshold)

    // check on mount
    checkScreenSize()

    // add listener for resize
    window.addEventListener('resize', checkScreenSize)

    // cleanup
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [threshold])

  return isAboveThreshold
}
