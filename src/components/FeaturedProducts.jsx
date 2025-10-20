import {products} from "../data/products.js";
import {useNavigate} from "react-router-dom";

export default function FeaturedProducts() {
    const navigate = useNavigate();

    return (
        <section className="relative w-full grid grid-cols-1 lg:grid-cols-3 gap-6 m-2">
            {
                products.filter( product => product.featured === true).map(product => (
                    <div key={product.id} className="flex flex-col items-center justify-between border rounded-lg p-4 shadow-sm hover:shadow-md transition">
                        <img src={product.image} alt={product.name} className="object-contain w-40 h-40 mb-4" />
                        <p className="text-lg text-text-main font-bold">{product.name}</p>
                        <p className="text-sm text-text-main">{product.price}</p>
                        <button
                            type="button"
                            className="mt-4 px-6 py-3 bg-primary hover:bg-primary/85 transition-colors rounded-xl shadow-lg"
                            onClick={() => navigate('/products')}
                        >

                            مشاهده محصول
                        </button>
                    </div>

                ))
            }
        </section>
    )
}