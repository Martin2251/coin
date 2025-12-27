import React from 'react'
import Image from 'next/image'
import Datatable from './components/datatable'

const page = () => {
  return (
 <main className='main-container'>
  <section className='home-grid'>
 <div id="coin-overview">
  <div className='header pt-2'>
    <Image src="https://assets.coingecko.com/coins/images/1/large/bitcoin.png" height={50} width={50} alt="bitcoin" />
  <div className='info'>
    <p>Bitcoin /BTC</p>
    <h1>$89k</h1>
  </div>
  </div>
 </div>
    <p>Trending Coins</p>
    <Datatable  />
  </section>
  <section className='w-full mt-7 space-y-4'>
    <p>cartegory</p>
  </section>
 </main>
  )
}

export default page
