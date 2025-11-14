import React from 'react'
import Navbar from './Navbar'
import Slider from './Slider'
import Counter from './Counter'
import Services from './Services'
import BoughtProperty from './BoughtProperty';
import Property from './Property'
import OurAnimities from './OurAnimities'
import Testmonial from './Testnomial'
import RentOffer from './RentOffer';
import Bought from './Bought';
const Home = () => {
  return (
    <>
      <Navbar />
      <Slider />
      <Counter />
      <Services />
      <Property />
      <OurAnimities />
      <Testmonial />
      <Bought/>
      <BoughtProperty/>
      <RentOffer/>
      
    </>
  )
}

export default Home
