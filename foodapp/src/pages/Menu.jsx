import React from 'react'
import pizz from '../assets/pizz.jpg'
import burger from "../assets/burger.webp"
import biryani from '../assets/biryani.webp'
import noodles from '../assets/noodles.webp'
import cakes from '../assets/cakes.webp'
import ice from '../assets/ice.webp'
import './Menu.css'
import { useState } from 'react'
import products from '../assets/data'
import { useNavigate } from 'react-router-dom'


const Menu = () => {

  const[selectcategory,setSelectcategory] = useState("all")


  const filterproducts = selectcategory === "all"? products : products.filter(p => p.category === selectcategory)

  const handlepizza = () => setSelectcategory("Pizza")
  const handleburger = () => setSelectcategory("Burger")
  const handlebiryani = () => setSelectcategory("Biryani")
  const handlenoodles = () => setSelectcategory("Noodles")
  const handlecakes = () => setSelectcategory("Cake")
  const handleice = () => setSelectcategory("Ice")
  const handleall = () => setSelectcategory("all")

  const navigate = useNavigate()



  const handleitem = (itemid) =>{
    navigate(`/items/${itemid}`)
  }




  return (
    <div>
      <div className='foods'>
          <button onClick={handleall}>All</button>
          <img src={pizz} className='cateimage'onClick={handlepizza} ></img>
          <img src={burger} className='cateimage'onClick={handleburger}></img>
          <img src={biryani} className='cateimage'onClick={handlebiryani}></img>
          <img src={noodles} className='cateimage' onClick={handlenoodles}></img>
          <img src={cakes} className='cateimage' onClick={handlecakes}></img>
          <img src={ice} className='cateimage' onClick={handleice}></img>
              

      </div>
      <div className='productitems'>
        {
          filterproducts.map((p)=>(
            <div className='card' >
              <img src={p.image} className='img' onClick={()=>handleitem(p.id)}></img>
              <p>{p.price}</p>
              <p>{p.name}</p>
              <button >Add to cart</button>
              <button>Add to favoriate</button>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Menu