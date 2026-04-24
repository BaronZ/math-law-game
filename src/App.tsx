import { Routes, Route } from 'react-router-dom'
import { GameProvider } from './context/GameContext'
import Layout from './components/Layout/Layout'
import Home from './pages/Home/Home'
import Learn from './pages/Learn/Learn'
import Practice from './pages/Practice/Practice'
import Challenge from './pages/Challenge/Challenge'
import Profile from './pages/Profile/Profile'
import WrongBook from './pages/WrongBook/WrongBook'

export default function App() {
  return (
    <GameProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/challenge" element={<Challenge />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/wrong-book" element={<WrongBook />} />
        </Route>
      </Routes>
    </GameProvider>
  )
}
