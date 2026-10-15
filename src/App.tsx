import { HashRouter, Route, Routes } from "react-router-dom"
import Home from "./Pages/Home/Home"
import Publications from "./Pages/Publications/Publications"

// HashRouter: o GitHub Pages não faz fallback de rotas para o index.html.
const App = () => {

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/publications" element={<Publications />} />
      </Routes>
    </HashRouter>
  )
}

export default App
