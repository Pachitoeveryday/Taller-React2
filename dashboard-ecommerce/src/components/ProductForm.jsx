import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router";

function ProductForm({ initialData, onSubmit }) {
  
  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  // Estados Iniciales

  const [formData, setFormData] = useState("");
  const location = useLocation();
  const { productId } = useParams();

  //Controlar Campos

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="form-group">
        <label htmlFor="title">Nombre del Producto</label>
        <input
          type="text"
          className="form-control"
          onChange={handleChange}
          value={formData.title}
          name="title"
        />
        <label htmlFor="category">Categoria</label>
        <input
          type="text"
          className="form-control"
          name="category"
          onChange={handleChange}
          value={formData.category}
        />
        <label htmlFor="price">Precio</label>
        <input
          type="number"
          className="form-control"
          name="price"
          value={formData.price}
          onChange={handleChange}
        />
      </form>
      <button onClick={handleSubmit}>
        {location.pathname === "/new" && "Agregar Usuario"}
        {location.pathname === `/edit/${productId}` && "Editar Usuario"}
      </button>
    </div>
  );
}

export default ProductForm;
