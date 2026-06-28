import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import NavBar from "./components/layout/NavBar"
import { ProjectContextProvider } from "./context/ProjectContext"
import DashboardSummary from "./components/dashboard/DashboardSummary"

function App() {
  return(
  <ProjectContextProvider>
      <Router>
      <NavBar />
    <Routes>
      <Route path="/" element={ <DashboardSummary/>} />
    </Routes>
    </Router>
  </ProjectContextProvider>
  )
}

export default App
