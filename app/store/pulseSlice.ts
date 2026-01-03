'use client'
import { createSlice } from '@reduxjs/toolkit'

export type Token = {
  id: string
  name: string
  price: number
  change: number
}

const initialState = {
  tokens: Array.from({ length: 8 }).map((_, i) => ({
    id: `t${i}`,
    name: `TOKEN${i + 1}`,
    price: +(Math.random() * 4 + 0.5).toFixed(3),
    change: 0
  }))
}

const slice = createSlice({
  name: 'pulse',
  initialState,
  reducers: {
    updatePrice(state) {
      const t = state.tokens[Math.floor(Math.random() * state.tokens.length)]

      const prev = t.price
      const next = +(prev + (Math.random() - 0.5) * 0.3).toFixed(3)

      t.price = Math.max(next, 0.001)
      t.change = t.price - prev
    }
  }
})

export const { updatePrice } = slice.actions
export default slice.reducer
