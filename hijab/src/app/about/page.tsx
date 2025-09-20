'use client'
import React from 'react'
import Link from 'next/link'

const About = () => {
  return (
    <div className="min-h-screen bg-[#fffaf3] p-10">
      <h1 className="text-4xl font-bold mb-6 text-[#4b2e20]">About BeanBuzz Coffee</h1>
      <p className="text-lg leading-8 text-[#3c2f2f]">
        At BeanBuzz, we're passionate about brewing the perfect cup. 
        Located in the heart of the city, our coffee shop offers a cozy atmosphere, fresh pastries, 
        and premium blends sourced from around the world. Whether you're grabbing a quick espresso 
        or relaxing with friends, we make sure every visit is memorable.
      </p>
      <p className="text-lg leading-8 text-[#3c2f2f] mt-4">
        We believe in sustainability, supporting local farmers, and delivering quality in every sip.
        Come experience the aroma, the taste, and the vibe of BeanBuzz.
      </p>
      <Link href="/" className="text-[#8b4513] hover:underline mt-6 inline-block">← Back to Home</Link>
    </div>
  )
}

export default About
