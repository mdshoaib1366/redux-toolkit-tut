import Header from "./components/Header"
import './App.css'
import Product from "./components/Product"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import CartList from "./components/CartList"

function App() {

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Product />}/>
        <Route path="/cart" element={<CartList />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
