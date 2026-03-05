import Products from "./pages/Products"
import {Routes, Route} from "react-router-dom"
function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Products/>} />
    </Routes>
    </>
  )
}

export default App
