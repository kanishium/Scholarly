import React from 'react'
import Navbar from '../components/Home/Navbar'
import Grid from '../components/Home/Grid'
import Footer from '../components/Home/Footer'
import Compare from '../components/Home/Compare'
import FeatureColleges from '../components/Home/FeatureColleges'
import Hero from '../components/Home/Hero'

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