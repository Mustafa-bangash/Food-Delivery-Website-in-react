import React, { useState } from 'react'
import './Home.css';
import Header from '../../Components/Header/Header';
import ExploreMenu from '../../Components/ExploreMenu/ExploreMenu';
import FoodDisplay from '../../Components/FoodDisplay/FoodDisplay';
import AppDownload from '../../Components/AppDownload/AppDownload';
const Home = () => {
    const [categary, setCategary] = useState('All');

  return (
    <div>
        <Header/>
        <ExploreMenu categary = {categary} setCategary = {setCategary} />
        <FoodDisplay categary = {categary}/>
        <AppDownload/>
    </div>
  )
}

export default Home