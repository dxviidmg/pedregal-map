import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Map from './components/map/Map'

function App() {
  const [count, setCount] = useState(0)

  const locations: Location[] = [
    { id: 1, lat: 19.4326, lng: -99.1332, name: "CDMX", status: "ok" },
    { id: 2, lat: 19.5, lng: -99.2, name: "Toluca", status: "warning" },
  ];

  return (
    <>
      <div style={{height: '90vh', width: '90vw'}}>      <Map locations={locations}></Map></div>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
