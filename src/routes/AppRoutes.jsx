import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Layout from "../layouts/Layout"
import Home from "../pages/Home"

export default function AppRoutes() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Aquí después agregamos Contacto, Blog, etc */}
        </Routes>
      </Layout>
    </Router>
  )
}
