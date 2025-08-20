
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './Login'
import Home from './Home'
import View from './View'
import Add from './Add'
import Update from './Update'
import Offer from './Offer'
import Header from './Header'




function App() {
 
   

  return (
    <>

    <Routes>

      <Route path='/' element={<Home/>}/>

      <Route path='login' element={<Login/>}/>

       <Route path='view' element={<View/>}/>

      <Route path='add' element={<Add/>}/>

      <Route path='offer' element={<Offer/>}/>

      <Route path='/update/:id' element={<Update/>}/> 

     

      


    </Routes>
    
     
    </>
  )
}

export default App
