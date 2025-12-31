import React from 'react'
import Link from 'next/link'
const page = () => {
  return (
    <div>
      <Link href="/">Home</Link>
      <Link href="/about">about</Link>
      <Link href="/contact">contact</Link>
    </div>
  )
}

export default page
