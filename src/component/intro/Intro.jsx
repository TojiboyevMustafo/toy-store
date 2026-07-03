import React from 'react'
import './Intro.css'
import Contiune from '../../assets/contiune.svg'

const Intro = () => {
  return (
    <div>
        <div className='intro-center'>
            <div className="intro-title">
                <p className='title-p'>About The Shop</p>
                <h1 className='title-h1'>Watch Our Story</h1>
                <p className="intro-p">There is no magic formula to write perfect ad copy. It is based on a
                number of factors, including ad placement, demographic, even the consumer’s mood.</p>
                <img src={Contiune} alt="" />
            </div>
        </div>
    </div>
  )
}

export default Intro