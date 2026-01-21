import React from 'react'
import { BrowserRouter,Routes, Route , Link } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import User from './User'
import NotFound from './NotFound'
import Mobile from './Mobile'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/'  element={<Home/>}/>
        <Route path='/about'  element={<About/>}/>
        <Route path='/user'  element={<User/>}/>
        <Route path='/contact'  element={<Contact/>}>
             //! nexted Routes
             <Route path='/contact/mobile' element={<Mobile/>}/>
        </Route>
        <Route path='*' element={<NotFound/> }/ >       
      </Routes>

      <ul>
        <li>
        <Link to='/'>Home</Link>
        </li>

        <li>
        <Link to='/about'>About</Link>
        </li>

        <li>
        <Link to='/user'>User</Link>
        </li>

        <li>
        <Link to='/contact'>Contact</Link>
        </li>

      </ul>
    </BrowserRouter>
  )
}



export default App