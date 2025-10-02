import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Images from './Images';
import ImageDetails from './ImageDetails';

export default function Nav() {
  return (
    <div>
        <BrowserRouter>
           <Routes>
             <Route path="/" element={<Images/>}/>
             <Route path="/image/:id" element={<ImageDetails />}/>
           </Routes>
        </BrowserRouter>
    </div>
  )
}
