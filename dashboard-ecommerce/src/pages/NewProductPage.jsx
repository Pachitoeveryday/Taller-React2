import ProductForm from "../components/ProductForm";
import { useOutletContext, useNavigate } from "react-router";
import { Link } from "react-router";

function NewProductPage(){

    const { setProducts } = useOutletContext();
    const navigate = useNavigate();


    const handleCreate = (formData) => {
        const newProduct = {...formData,
            id: Date.now(),
            title: formData.title,
            category: formData.category,
            price: formData.price
        }
        setProducts(prevProduct => [...prevProduct, newProduct]);
        navigate('/');
    }
    return(
        <ProductForm onSubmit={handleCreate} initialData={{title: "", category: "", price: 0}}/>
    )
}

export default NewProductPage;