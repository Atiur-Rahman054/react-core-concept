
import { Suspense } from 'react'
import './App.css';
import Bottles from './components/bottles/Bottles';

const bottlesPromise = fetch('https://raw.githubusercontent.com/ProgrammingHero1/awesome-water-bottles/refs/heads/main/public/bottles.json')
  .then(res => res.json());

function App() {

  return (
    <>
      <h1>My Awesome Bottle</h1>
      <Suspense fallback={<h2>Data is loading.....</h2>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
    </>
  )
}

export default App
