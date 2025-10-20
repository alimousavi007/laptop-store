import {useState, useMemo} from "react";
import {FilterContext} from "./FilterContext.jsx";
import {categories} from "../data/categories.js";

export default function FilterProvider({children}) {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedSubCategory, setSelectedSubCategory] = useState(null);

    const handleSelectedCategory = (categoryId) =>{
        setSelectedCategory(categoryId);
        setSelectedSubCategory(null);
    };
    const handleSelectedSubCategory  = (subCategoryName) =>{
        setSelectedSubCategory(subCategoryName);
    };

    const value = useMemo(
        () =>({
                selectedCategory,
                selectedSubCategory,
                setSelectedSubCategory,
                setSelectedCategory,
                handleSelectedSubCategory,
                handleSelectedCategory,
                categories,
            }),[selectedCategory, selectedSubCategory]);

    return(
        <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
    );
}