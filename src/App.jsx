import React from 'react'
import './App.css'
import Header from './component/header/Header'
import Shop from './component/shop/Shop'
import Intro from './component/intro/Intro'
import About from './component/about/About'
import Photo from './component/photo/Photo'
import Foot from './component/foot/Foot'

const App = () => {
  return (
    <div className='app'>
       <Header />
       <Shop />
       <Intro />
       <About />
       <Photo />
       <Foot />
    </div>
  )
}

export default App