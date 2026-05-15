import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MangroveForestPark from './pages/MangroveForestPark'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MangroveForestPark />} />
        <Route path="/mangrove" element={<MangroveForestPark />} />
      </Routes>
    </Router>
  )
}

export default App