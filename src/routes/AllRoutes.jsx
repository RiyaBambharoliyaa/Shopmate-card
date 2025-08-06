import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Cart, Home } from '../pages'

export const AllRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Home></Home>}></Route>
            <Route path='/cart' element={<Cart/>}></Route>
        </Routes>
    </div>
  )
}

