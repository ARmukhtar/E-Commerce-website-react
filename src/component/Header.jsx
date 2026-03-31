import React from 'react'

export default function Header() {
  return (
    <div className="w-full bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 text-black overflow-hidden">
      <div className="whitespace-nowrap animation-scroll flex gap-10 py-2 font-semibold tracking-wide">
        <span>10% OFF ALL PRODUCTS – LIMITED TIME ONLY</span>
        <span>Free Shipping Available</span>
        <span>Secure Payment with Paystack</span>
        <span>Special Deals Everyday</span>
      </div>
    </div>
  )
}
