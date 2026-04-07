import { useState } from 'react'
import fenceImg from './assets/fence.png'
import holeImg from './assets/hole.png'
import deckImg from './assets/deck.png'
import './App.css'

function App() {
  return (
  <div className="main-container">
    <div className="head-section">
      <h1 className="main-title">Quote Calculator</h1>
      <p className="main-subtitle">What type of project do you want to start today?</p>
    </div>
    <div className="cards">
      <div className="card card-1">
        <div className="card-img-wrapper">
          <img 
          className="card-img" 
          src={fenceImg}
          alt="Fence Image"></img>
        </div>
        <div className="card-content">
          <h2 className="card-title">Fences and Gates</h2>
        </div>
      </div>
      <div className="card card-2">
        <div className="card-img-wrapper">
          <img 
          className="card-img" 
          src={holeImg}
          alt="PostHole Image"></img>
        </div>
        <div className="card-content">
          <h2 className="card-title">PostHoles</h2>
        </div>
      </div>
      <div className="card card-3">
        <div className="card-img-wrapper">
          <img 
          className="card-img" 
          src={deckImg}
          alt="Decks Image"></img>
        </div>
        <div className="card-content">
          <h2 className="card-title">Decks</h2>
        </div>
      </div>
    </div>
  </div>
  )
}

export default App
