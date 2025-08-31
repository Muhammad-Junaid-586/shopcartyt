import { Heart } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const FavoriteButton = () => {
  return (
        <Link href={'/cart'} className='group relative'>
      <Heart className='w-6 h-6 text-shop_btn_dark_green group-hover:text-shop_light_green hoverEffect' />
      <span className='absolute -top-2 -right-2 text-xs text-white bg-shop_btn_dark_green w-4 h-4 flex items-center justify-center rounded-full font-semibold'>0</span>
    </Link>
  )
}

export default FavoriteButton