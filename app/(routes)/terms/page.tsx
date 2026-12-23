import React from 'react'
import type { Metadata } from 'next'
import TermsPage from '@/views/terms/home'

export const metadata: Metadata = {
  alternates: { canonical: '/terms' },
}

type Props = {}

export default function page({}: Props) {
  return (
    <>
      <TermsPage />
    </>
  )
}
