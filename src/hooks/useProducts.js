import {useState, useMemo} from "react";
import {categories} from "../data/categories.js";
import {products} from "../data/products.js";

export default function useProducts() {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedSubCategory, setSelectedSubCategory] = useState(null);


}