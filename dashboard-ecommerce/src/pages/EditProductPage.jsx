import React, {useState, useEffect} from 'react'
import { useNavigate, useOutletContext, useParams } from 'react-router';
import ProductForm from '../components/ProductForm';


function EditProductPage(){
    const {setProducts} = useOutletContext();
    const {productId} = useParams();
    const navigate = useNavigate();
    const [productData, setProductData] = useState(null);

    useEffect(()=>{
        const cargarUsuario = async () => {
        const response = await fetch(`https://dummyjson.com/products/${productId}`);
        const data = await response.json();
        setProductData(data);
    }
    cargarUsuario();
    },[productId]);

    const handleUpdate = (formData) => {
        setProducts(prevProducts => prevProducts.map(p => p.id === Number(productId)?{...p, ...formData}:p));
        navigate("/");
    };

    return(
        <div>
            {productData === null?"Cargando datos del producto...":
            <ProductForm onSubmit = {handleUpdate} path = {productId} initialData = {productData}/>}
        </div>
    )
}

export default EditProductPage;