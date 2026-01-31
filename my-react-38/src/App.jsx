import React, { Suspense } from 'react'
import './App.css'
import Countries from './components/contries/contries.jsx'

const contriesPromise = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json())


function App() {
  

  return (
    <>  
      <Suspense fallback={<p>Nadir vai loading.....</p>}><Countries contriesPromise={contriesPromise}></Countries></Suspense>
    </>
  )
}

export default App
