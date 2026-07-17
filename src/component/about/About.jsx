import React from 'react'
import './About.css'
import Bro from '../../assets/bro.png'
import Telegram from '../../assets/telegram.svg'

const About = () => {
    return (
        <div className='about'> 
            <div className='about-head'>
                <p className='head-p'>Made for Webflow</p>
                <h1 className="head-h1">Simple & Colorful Ecommerce
                    <br />
                    Template for Your Business</h1>
            </div>
            <div className='about-center'>
                <div className="about-one">
                    <h1 className="about-h1">Available for FREE!</h1>
                    <p className="about-p">A successful marketing plan relies 
                        heavily on the pulling-power of advertising copy. 
                        Writing result-oriented ad copy is difficult, as it must appeal
                        to, entice, and convince consumers to take action. There is no magic 
                        formula to write perfect ad copy</p>
                    <button className="about-btn">GET IT NOW</button>
                </div>
                <div className='about-two'>
                    <img className='about-bro-img' src={Bro} alt="Bro" />
                </div>
            </div>
            <div className='about-foot'>
                <div className='about-foot-one'>
                    <img src={Telegram} alt="" />
                    <h2>Subscribe to our newsletter
                        <br /> & get <span>10% discount!</span> </h2>
                </div>
                <div className='about-foot-two'>
                    <input className="foot-input" type="text" placeholder='Enter' />
                    <button className="foot-btn"></button>
                </div>
            </div>
        </div>
    )
}

export default About