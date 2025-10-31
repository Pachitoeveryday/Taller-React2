import React from "react";
import { NavLink } from "react-router";
import EditProductPage from "../pages/EditProductPage";
import NewProduct from "../pages/NewProductPage";
import { Outlet } from "react-router";

function Layout({products, setProducts, error, loading, setLoading, setError}) {

  return (
    <div className="app-layout">
      <nav className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-nav">
            <ul>
              <li>
                <NavLink to="/new">Nuevo Producto</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <main className="main-content">
      <Outlet context={{products, setProducts, error, loading, setLoading, setError}} />
      </main>
    </div>
  );
}

export default Layout;
