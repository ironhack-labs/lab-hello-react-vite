import { useState } from 'react'
import './App.css'

function App() {

  return (
    <>
      <header> 
        <img src='src/assets/ironhack-logo-xs.png' alt='Ironhack Logo' />
        <img className='menuBar' src='src/assets/menu-top-xs.png' alt='Menu' />
      </header>

      <main>
          <h1> Say hello to ReactJS </h1>
          <h3> You will learn how to use <br/> the most popular frontend library, <br/> and become a super Ninja developer.</h3>
          <button> Awesome! </button>
      </main>
      <footer>
        <div>
          <img src='src/assets/icon1.png' alt='Code editor with a security shield'/>
          <h4> Declarative </h4>
          <p> React makes it painless to create interactive UIs. </p>
        </div>
        <div>
          <img src='src/assets/icon2.png' alt='Laptop displaying a video tutorial'/>
          <h4> Components </h4>
          <p> Build encapsulated components that manage their state. </p>
        </div>
        <div>
          <img src='src/assets/icon3.png' alt='Desktop monitor with a settings gear and analytics'/>
          <h4> Single-way</h4>
          <p> A set of immutable values are passed to the component's. </p>
        </div>
        <div>
          <img src='src/assets/icon4.png' alt='Laptop displaying a code editor'/>
          <h4> JSX </h4>
          <p> Statically-typed, designed to run on modern browsers. </p>
        </div>
      </footer>
    </>
  )
}

export default App
