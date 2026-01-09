import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Map from './components/map/Map'
import { getIncidents } from './components/apis/incidents'

type Coords = {
  latitude: number
  longitude: number
}

type Incident = {
  id: number
  title: string
  latitude: string
  longitude: string
  status: string
  category: string
  severity: string
  lat?: number
  lng?: number
}

type Center = [number, number]

function App() {
  const [count, setCount] = useState(0)
  const [coords, setCoords] = useState<Coords | null>(null)
  const [incidentsMap, setIncidentsMap] = useState<Incident[]>([])

  // Obtener ubicación
  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocalización no soportada por tu navegador")
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })
      },
      (error) => {
        console.error("Error obteniendo ubicación:", error)
      }
    )
  }, [])

  // Obtener incidentes
  useEffect(() => {
    if (!coords) return

    const fetchIncidents = async () => {
      try {
        const response = await getIncidents(coords)
        const incidents = response.data

        const formattedIncidents = incidents
          .filter((incident: Incident) => incident.status === "A")
          .map((incident: Incident) => ({
            ...incident,
            lat: Number(incident.latitude),
            lng: Number(incident.longitude),
          }))
        
        console.log('formattedIncidents', formattedIncidents)

        setIncidentsMap(formattedIncidents)

        
      } catch (error) {
        console.error("Error obteniendo incidentes:", error)
      }
    }

    fetchIncidents()
  }, [coords])

  return (
    <>
      <div style={{ height: '90vh', width: '90vw' }}>
        {!coords ? (
          <p>Obteniendo ubicación...</p>
        ) : (
          <Map
            locations={incidentsMap}
            center={[coords.latitude, coords.longitude]}
          />
        )}
      </div>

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
        <button onClick={() => setCount(count + 1)}>
          count is {count}
        </button>
      </div>
    </>
  )
}

export default App
