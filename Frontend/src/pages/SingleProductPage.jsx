import { useParams } from "react-router-dom";
import api from "../pages/Api.js"; // Import the API instance
import { useState, useEffect } from "react";


function SingleProducts(){
    const { product_id } = useParams(); // Destructure the product_id from props
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api
            .get(`/products/${product_id}`)
            .then((response) => {
                setProduct(response.data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("There was an error fetching the product:", error);
                setLoading(false);
            });
    }, [product_id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!product) {
        return <div>Product not found</div>;
    }

    return (
        <>
            <div className="single-product grid grid-cols-5 grid-rows-5 gap-4 w-[60vw] h-[60vh] m-6">
                <img src={`/Images/${product.image}`} alt={product.productName} className="col-span-2 row-span-2 w-full h-fit rounded-2xl"/>
                <h1 class="col-span-1 col-start-4 row-start-2 font-bold text-5xl">{product.productName}</h1>
                <p class="col-span-1 col-start-4 row-start-3 text-3xl">{`£${product.price}`}</p>
                <div className="button col-start-5 row-start-3 bg-amber-200 w-fit h-fit p-3 rounded-4xl hover:-translate-y-1.5 hover:shadow-blue-900/50 hover:shadow-lg">
                    <button className="add-to-cart">Add to Cart</button>
                </div>
            </div>
            
            
        </>
        
    );
}

export default SingleProducts;