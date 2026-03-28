import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Welcome from './pages/Welcome'
import Login from './pages/Login'
import StageSelect from './pages/StageSelect'
import StageChallenge from './pages/StageChallenge'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/stages" element={<StageSelect />} />
        <Route path="/stagechallenge" element={<StageChallenge />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
