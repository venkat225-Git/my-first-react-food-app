import React from 'react'
import { useParams } from 'react-router-dom'
import products from '../assets/data'
import './Items.css'

const Items = () => {
    const{itemid} = useParams()
    const product = products.find((p)=>p.id===Number(itemid))

  return (
    <div>
        {
            <div>
                <img src={product.image} className='img5'></img>
                <p>{product.name}</p>
                <p>{product.price}</p>
                <button>add to cart</button>
            </div>
            
        }
    </div>
  )
}

export default Items 