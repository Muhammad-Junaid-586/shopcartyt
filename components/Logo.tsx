import { cn } from '@/lib/utils'
import Link from 'next/link'
import React from 'react'

const Logo = ({className}: {className?: string}) => {
  return (
    <Link className={cn('text-2xl font-black text-shop_btn_dark_green tracking-wider uppercase hover:text-shop_light_green hoverEffect group font-sans', className)} href="/">
      <h2>shopcar<span className=' text-shop_light_green group-hover:text-shop_dark_green hoverEffect'>t</span></h2>
    </Link>
  )
}

export default Logo