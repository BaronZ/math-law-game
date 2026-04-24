import { Routes, Route } from 'react-router-dom'
import { GameProvider } from './context/GameContext'
import Layout from './components/Layout/Layout'
import ProjectSelect from './pages/ProjectSelect/ProjectSelect'
import Grade4Home from './pages/Grade4/Home/Home'
import Grade4Learn from './pages/Grade4/Learn/Learn'
import Grade4Practice from './pages/Grade4/Practice/Practice'
import Grade4Challenge from './pages/Grade4/Challenge/Challenge'
import Grade4Profile from './pages/Grade4/Profile/Profile'
import Grade4WrongBook from './pages/Grade4/WrongBook/WrongBook'
import Grade2Home from './pages/Grade2/Home/Grade2Home'
import Grade2Chinese from './pages/Grade2/Chinese/Grade2Chinese'
import Grade2Math from './pages/Grade2/Math/Grade2Math'
import Grade2Profile from './pages/Grade2/Profile/Grade2Profile'
import Grade1Home from './pages/Grade1/Home/Grade1Home'
import Grade1Chinese from './pages/Grade1/Chinese/Grade1Chinese'
import Grade1Math from './pages/Grade1/Math/Grade1Math'
import Grade1Profile from './pages/Grade1/Profile/Grade1Profile'

export default function App() {
  return (
    <GameProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<ProjectSelect />} />
          <Route path="/grade4" element={<Grade4Home />} />
          <Route path="/grade4/learn" element={<Grade4Learn />} />
          <Route path="/grade4/practice" element={<Grade4Practice />} />
          <Route path="/grade4/challenge" element={<Grade4Challenge />} />
          <Route path="/grade4/profile" element={<Grade4Profile />} />
          <Route path="/grade4/wrong-book" element={<Grade4WrongBook />} />
          <Route path="/grade2" element={<Grade2Home />} />
          <Route path="/grade2/chinese" element={<Grade2Chinese />} />
          <Route path="/grade2/math" element={<Grade2Math />} />
          <Route path="/grade2/profile" element={<Grade2Profile />} />
          <Route path="/grade1" element={<Grade1Home />} />
          <Route path="/grade1/chinese" element={<Grade1Chinese />} />
          <Route path="/grade1/math" element={<Grade1Math />} />
          <Route path="/grade1/profile" element={<Grade1Profile />} />
        </Route>
      </Routes>
    </GameProvider>
  )
}
