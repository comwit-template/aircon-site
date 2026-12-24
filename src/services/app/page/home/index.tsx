'use client'

import { Hero } from './hero'
import { Process } from './process'
import { Room } from './room'
import { Works } from './works'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Room />
      <Works />
      <Process />
    </>
  )
}
