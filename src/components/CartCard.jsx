// import React from 'react'
// import './CartCard.css';
// import { usecart } from '../context/CartContext';


// export const CartCard = ({product}) => {
//  const {removeFromCart} =  usecart()
//   const {name,price,image} = product;
//   return (
//     <div className='cartCard'>
//       <img src={image} alt={name} />
//       <p className='productName'>{name}</p>
//       <p className='productPrice'>${price}</p>
//       <button onClick={()=>{removeFromCart(product)}}>Remove</button>
//     </div>
//   )
// }

// import { useCart } from "../context/CartContext";
// import { usecart } from "../context/CartContext";
import { useCart } from "../context/CartContext";
import "./CartCard.css";

export const CartCard = ({product}) => {
  const { removeFromCart } = useCart();

  const {name, price, image} = product;

  return (
      <div className="cartCard">
        <img src={image} alt={name} />
        <p className="productName">{name}</p>
        <p className="productPrice">${price}</p>
        <button onClick={() => removeFromCart(product)}>Remove</button>
      </div>
  )
}