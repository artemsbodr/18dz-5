import { useState } from 'react'
import './App.css'
import Statistics from './all/Statistics/Statistics.jsx'
import data from '../data.json'
import friends from '../friends.json'
import FriendList from './all/Friend/Friend.jsx'

function App() {

  return (
    <>
      <Statistics files={data} />
      <h1>Friends List</h1>
      <FriendList items={friends} />


      
    </>
  )
}

export default App
