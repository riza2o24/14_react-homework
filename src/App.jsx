import { Route, Routes } from "react-router-dom"
import Users from "./components/users/Users"
import Ichi from "./pages/Ichi"

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Users/>}/>
        <Route path="/ishiga/:id" element={<Ichi/>}/>
      </Routes>
    </div>
  )
}

export default App
