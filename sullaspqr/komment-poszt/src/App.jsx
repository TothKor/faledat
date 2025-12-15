import { Routes, Route, NavLink } from "react-router-dom"
import {GetProd} from "./pages/GetProd"
import {GetProdById} from "./pages/GetProdById"
import {PostProd} from "./pages/PostProd"
import './App.css'

export const App = () => {

  return (
    <>
    <nav className="navbar navbar-expand-sm navbar-light bg-light">
       <div className="container-fluid">
    <NavLink className="navbar-brand" to="/">Menü</NavLink>

    {/* Hamburger gomb */}
    <button 
      className="navbar-toggler" 
      type="button" 
      data-bs-toggle="collapse" 
      data-bs-target="#navbarNav" 
      aria-controls="navbarNav" 
      aria-expanded="false" 
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav">
          <li className="nav-item">
          </li>
           <li className="nav-item">
            <NavLink to={'/Products'} className={({isActive}) => 
            "nav-link" + (isActive ? " active" : "")}>
            <span className="nav-link"><i className="bi bi-safe2"></i>Products</span>
            </NavLink>
          </li>
           <li className="nav-item">
            <NavLink to={'/Products/search'} className={({isActive}) => 
            "nav-link" + (isActive ? " active" : "")}>
            <span className="nav-link"><i className="bi bi-safe2"></i>Product by id</span>
            </NavLink>
          </li>
           <li className="nav-item">
            <NavLink to={'/Products/create'} className={({isActive}) => 
            "nav-link" + (isActive ? " active" : "")}>
            <span className="nav-link"><i className="bi bi-safe2"></i>Create Product</span>
            </NavLink>
          </li>
        </ul>
      </div>
      </div>
    </nav>
      <h1>React Router Példa</h1>
      
        <Routes>
          <Route path="/Products" element={<GetProd />} />
          <Route path="/Products/search" element={<GetProdById />} />
          <Route path="/Products/create" element={<PostProd />} />
        </Routes>
    </>
  )
}

export default App