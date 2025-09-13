import React from 'react'
import './Hero.css'
import banner from "../assets/banner.jpg"
import pizz from '../assets/pizz.jpg'
import burger from "../assets/burger.webp"
import biryani from '../assets/biryani.webp'
import noodles from '../assets/noodles.webp'
import cakes from '../assets/cakes.webp'
import ice from '../assets/ice.webp'



const Hero = () => {


 
  return (
    <div>
      <div>
        <img src={banner}></img>
      </div>
      <div className='foods'>
        <img src={pizz} className='cateimage' ></img>
        <img src={burger} className='cateimage'></img>
        <img src={biryani} className='cateimage'></img>
        <img src={noodles} className='cateimage' ></img>
        <img src={cakes} className='cateimage' ></img>
        <img src={ice} className='cateimage' ></img>
                    
      
      </div>


      
    </div>
    
  )
}

export default Hero