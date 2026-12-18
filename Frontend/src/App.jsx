import React from 'react'
import {Toaster} from 'react-hot-toast'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Protect from './Components/Protect'
import ProtectLayout from './Components/ProtectLayout'
import Dashboard from './pages/Dashboard'
import Pricing from './pages/Pricing'
import Session from './pages/Session'
import MeetingRoom from './pages/MeetingRoom'
const App = () => {
  return (
    <>
    <Toaster/>
    <Routes>
    <Route path='/login' element = {<Login mode ="login"/>}/>
    <Route path='/register' element = {<Login mode ="register"/>}/>

    <Route element={<Protect/>}>
    <Route element = {<ProtectLayout/>}>
    <Route path='/dashboard' element = {<Dashboard/>} />
    <Route path ='/session' element = {<Session/>}/>
    <Route path='/pricing' element = {<Pricing/>} />
-   </Route>
    <Route path='/meeting/:meetingId' element = {<MeetingRoom/>} />
    </Route>
    <Route path = '*' element={<Navigate to ='/dashboard' replace/>}/>
    </Routes>
    
    </>
  )
}

export default App
