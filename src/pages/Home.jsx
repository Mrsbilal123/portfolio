
import React from 'react'
import Hero from "../components/Hero";
import Main from "../components/Main";
import Newsletter from "../components/Newsletter";
import Cards from "../components/Cards";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Main />
      <Newsletter />
      <Cards />
      <Footer />
    </>
  )
}

export default Home;
