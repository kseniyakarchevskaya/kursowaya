import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Section1 from './section1/section1'
import Section3 from './section3/section3'
import Section2 from './section2/section2'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
        <Routes>
            <Route path='/section1' element={<Section1 />} />
            <Route path='/section3' element={<Section3 />} />
            <Route path='/section2' element={<Section2 />} />
        </Routes>
     </BrowserRouter>
  </StrictMode>
     
)
