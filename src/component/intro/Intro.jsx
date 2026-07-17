import React from 'react'
import './Intro.css'
import Contiune from '../../assets/contiune.svg'
import videoBg from '../../assets/videos/video.mp4'

const Intro = () => {
  return (
    <div>
        <div className='intro-center'>
            <div className="video-overlay"></div>
            <video autoPlay loop muted className="intro-video">
                <source src={videoBg} type="video/mp4" />
            </video>
            <div className="intro-title">
                <p className='title-p'>About The Shop</p>
                <h1 className='title-h1'>Watch Our Story</h1>
                <p className="intro-p">There is no magic formula to write perfect ad copy. It is based on a
                number of factors, including ad placement, demographic, even the consumer’s mood.</p>
            </div>
        </div>
    </div>
  )
}

export default Intro