//import {categories} from "../data/categories.js";
import {products} from "../data/products.js";
import ProductList from '../components/ProductList.jsx';
import {useContext, useMemo} from "react";
import {FilterContext} from "../context/FilterContext.jsx";
import {useSearchParams} from "react-router-dom";

export default function ProductsPage() {
    const {selectedCategory, selectedSubCategory} = useContext(FilterContext);
    const [searchParams] = useSearchParams();
    const searchTerm = searchParams.get("search") || "";
    const normalizedSearchTerm = searchTerm.trim().toLocaleLowerCase();

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            /* بر اساس دسته*/
            if(selectedCategory && product.categories !== selectedCategory) return false;
            /* بر اساس زیردسته */
            if(selectedSubCategory && product.subcategory !== selectedSubCategory) return false;
            /* جستجو*/
            if (normalizedSearchTerm) {
                const name = product.name?.trim()?.toLocaleLowerCase();
                const desc = product.description?.trim()?.toLocaleLowerCase();

                if(!name.includes(normalizedSearchTerm)
                && !desc.includes(normalizedSearchTerm))
                    return false;
            }
            return true;
        });
    }, [selectedCategory, selectedSubCategory,normalizedSearchTerm]);

    console.log(normalizedSearchTerm);
    return (

        <ProductList products={filteredProducts} searchTerm={normalizedSearchTerm} className="hidden mt-3"/>
    );
}