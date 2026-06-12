import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import GreetingCardsPage from "./pages/GreetingCardsPage"
import HomeandDecoPage from "./pages/HomeandDecoPage"
import Contact from "./pages/Contact"
import About from "./pages/About"
import Product from "./pages/Product"
import Cart from "./pages/Cart"
import Login from "./pages/Login"
import PlaceOrder from "./pages/PlaceOrder"
import Orders from "./pages/Orders"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

const App = () => {
  return (
    <div>

      <Navbar/>
      <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/greeting-card"
        element={<GreetingCardsPage />}
      />

      <Route
        path="/home-and-deco"
        element={<HomeandDecoPage />}
      />

      <Route
        path="/contact"
        element={<About />}
      />

      <Route
        path="/contact"
        element={<Contact />}
      />

      <Route
        path="/product/:product_id"
        element={<Product />
          
        }
        />

        <Route
        path="/cart"
        element={<Cart />}
        />

        <Route
        path="/login"
        element={<Login />}
        />

        <Route
        path="/place-order"
        element={<PlaceOrder />}
        /> 

        <Route
        path="/orders"
        element={<Orders />}
        />

      </Routes>
      <Footer />
    </div>
  )
}

export default App