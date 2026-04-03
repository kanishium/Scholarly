import React from 'react'
import Navbar from '../components/Home/Navbar'
import Grid from '../components/Home/Grid'
import Footer from '../components/Home/Footer'
import Compare from '../components/Home/Compare'
import Hero from '../components/Home/hero'

const Home = () => {
  return (
    <>
    <Navbar/>
    <Hero/>
    <Compare/>
    <Grid/>
    <Footer/>
    </>
  )
}

export default Home