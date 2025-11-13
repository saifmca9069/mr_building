import React from 'react'
import Hero from '../Homecontent/Hero'
import ProductRange from '../Homecontent/ProductRange'
import Trending from '../Homecontent/Trending'
import ReachClients from '../Homecontent/ReachClients'
import PebApplications from '../Homecontent/PebApplications'
import ContactInfo from '../Homecontent/ContactInfo'

const Home = () => {
  return (
    <div>
      <Hero/>
      <ProductRange/>
      <Trending/>
      <ReachClients/>
      <PebApplications/>
      <ContactInfo/>
    </div>
  )
}

export default Home
