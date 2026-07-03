import React from 'react'
import './Foot.css'
import Twitter from '../../assets/twitter.svg'
import Facebook from '../../assets/facebook.svg'
import Instagram from '../../assets/instagram.svg'
import Pinterest from '../../assets/pinterest.svg'
import Youtube from '../../assets/youtube.svg'

const Foot = () => {
  return (
    <div className='foot'>
        <div className='foot-start'>
            <div>
                <h1 className='foot-one-h1'>ToyStore</h1>
            </div>
            <div className='foot-two'>
                <p className='foot-two-p'>Home</p>
                <p className='foot-two-p'>Catalog</p>
                <p className='foot-two-p'>Delivery</p>
                <p className='foot-two-p'>About</p>
                <p className='foot-two-p'>Contacts</p>
            </div>
            <div className='foot-three'>
                <img src={Twitter} alt="" />
                <img src={Facebook} alt="" />
                <img src={Instagram} alt="" />
                <img src={Pinterest} alt="" />
                <img src={Youtube} alt="" />
            </div>
        </div>
        <div className='end'>
            <div className='end-one'>
                <p className='end-p'>Created with love by</p>
                <p className='end-p'>Elastic Themes</p>
            </div>
            <div className='end-two'>
                <p className='end-p'>Powered by</p>
                <p className='end-p'>Webflow</p>
                <p className='end-p'>Style Guide</p>
                <p className='end-p'>Licensing</p>
            </div>
        </div>
    </div>
  )
}

export default Foot