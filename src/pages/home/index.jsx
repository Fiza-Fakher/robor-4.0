import React from 'react'
import Hero from '../../components/home/Hero'
import HomeAbout from '../../components/home/HomeAbout'
import HomeServices from '../../components/home/HomeServices'
import WhyChoose from '../../components/home/WhyChoose'
import Project from '../../components/home/Project'
import FAQ from '../../components/home/FAQ'
import Blog from '../../components/home/Blog'

function Home() {
  return (
    <>
    <Hero/>
    <HomeAbout/>
    <HomeServices/>
    <WhyChoose/>
    <Project/>
    <FAQ/>
    <Blog/>
    </>
  )
}

export default Home
