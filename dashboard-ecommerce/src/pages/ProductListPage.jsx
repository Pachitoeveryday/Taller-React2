import { useOutletContext } from "react-router";
import { Link } from "react-router";

const sleep = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

function ProductListPage() {
  const { products, loading, error, setError, setProducts, setLoading } =
    useOutletContext();
  const handleDelete = async (id) => {
    if (window.confirm("Esta seguro de eliminar el producto")) {
      try {
        await sleep(1500);

        const willFail = Math.random() < 0.2;

        if (willFail) {
          throw new Error(
            "Error en la red de simulado! No se pudo conectar con el servidor"
          );
        }
        setProducts((prevProducts) => prevProducts.filter((p) => p.id !== id));
      } catch (err) {
        console.error("Error simulado: ", err.message);
        setError(err);
      } finally {
        setLoading(false);
      }
    }
  };
  return (
    <div>
      <h2>Nuestros Productos</h2>
      <table className="product-table product-table-wrapper">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Categoria</th>
            <th>Precio</th>
            <th>Acciones</th>
            <th>Imagen</th>
          </tr>
        </thead>
        <tbody>
          {products?.map((product) => (
            <tr key={product.id}>
              <td>{product.title}</td>
              <td>{product.category}</td>
              <td>{product.price}</td>
              <td>
                <Link to={`/edit/${product.id}`} className="btn-link btn-edit">
                  Editar
                </Link>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(product.id)}
                >
                  Eliminar
                </button>
              </td>
              <td className="product-thumbnail">
                <img src={product.thumbnail} alt="" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {loading == true && <div className="loader-container"></div>}
      {error != null  && <div className="error-container"></div>}
    </div>
  );
}

export default ProductListPage;
