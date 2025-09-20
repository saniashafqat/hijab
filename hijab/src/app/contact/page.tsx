'use client'
import React from 'react'
import Link from 'next/link'

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#fefcf9] p-10">
      <h1 className="text-4xl font-bold mb-6 text-[#4b2e20]">Contact Us</h1>
      <p className="text-lg text-[#3c2f2f] mb-3">📍 Address:  Coffee Street, Lahore, Pakistan</p>
      <p className="text-lg text-[#3c2f2f] mb-3">📞 Phone: 0316-3949678</p>
      <p className="text-lg text-[#3c2f2f] mb-3">📧 Email: saniashafqat49@gmail.com</p>
      <Link href="/" className="text-[#8b4513] hover:underline mt-6 inline-block">← Back to Home</Link>
    </div>
  )
}

export default Contact
