'use client'

import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { updatePrice } from 'app/store/pulseSlice'

export function useMockPrices() {
  const dispatch = useDispatch()

  useEffect(() => {
    const id = setInterval(() => {
      dispatch(updatePrice())
    }, 1200)

    return () => clearInterval(id)
  }, [dispatch])
}
