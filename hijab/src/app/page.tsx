'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Home = () => {
  return (
    <div className="min-h-screen bg-[#f7f3ee] flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-5xl font-bold mb-4 text-[#5b3a29]">Welcome to BeanBuzz Coffee</h1>
      <Image 
        src="/coffee.jpg" 
        alt="Coffee Shop" 
        width={600} 
        height={400} 
        className="rounded-lg shadow-lg mb-6"
      />
      <div className="space-x-6">
        <Link href="/about" className="text-[#8b4513] text-lg hover:underline">About</Link>
        <Link href="/contact" className="text-[#8b4513] text-lg hover:underline">Contact</Link>
      </div>
    </div>
  )
}

export default Home
