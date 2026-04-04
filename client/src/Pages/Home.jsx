import React from 'react'
import Navbar from '../components/Home/Navbar'
import Grid from '../components/Home/Grid'
import Footer from '../components/Home/Footer'
import Compare from '../components/Home/Compare'
import Hero from '../components/Home/hero'
import FeatureColleges from '../components/Home/FeatureColleges'

const Home = () => {
  return (
    <>
    <Navbar/>
    <Hero/>
    <Compare/>
    <FeatureColleges/>
    <Grid/>
    <Footer/>
    </>
  )
}

export default Home