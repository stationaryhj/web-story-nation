import React from 'react'
import type { Metadata } from 'next'
import SearchPage from '@/views/search/home'

export const metadata: Metadata = {
  alternates: { canonical: '/search' },
}

type Props = {}

export default function page({}: Props) {
  return (
    <>
      <SearchPage />
    </>
  )
}
