import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

export default function ProductItem({ product,searchTerm}) {
    console.log(searchTerm);
    const escapeRegex = (text) => {
        if(!text) return "";
        const regexEscapeChars = /[.*+?^${}()|[\]\\]/g;
        // هر کاراکتر خاص رو با بک‌اسلش قبلش جایگزین می‌کنیم
        const escaped = text.replace(regexEscapeChars, "\\$&");
        return escaped;
    };

    const highlightText = (text, searchTerm) => {
        if(!searchTerm) return text;
        if(!text) return "";
        const normalizedSearchTerm = searchTerm?.trim()?.toLowerCase();
        //const normalizedText = text?.trim()?.toLowerCase();



        const safeTerm = escapeRegex(normalizedSearchTerm)
        const regexSafeTerm = new RegExp(`(${safeTerm})`, "gi");

        const parts = text.split(regexSafeTerm);

        const mappedSearchTerm = parts.map( (part,i) => {
            if(part.toLowerCase() === normalizedSearchTerm) {
                return <mark key={i} className="bg-yellow-200 text-text-main rounded-sm px-0.5">{part}</mark>
            }else return part;
        });

        return mappedSearchTerm;
    }

    const { addToCart } = useContext(CartContext);

    return (
        <div className="bg-card text-text-main rounded-xl shadow-lg p-4 flex flex-col gap-4 hover:shadow-2xl transition-shadow duration-300">
            {/* تصویر محصول */}
            <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded-md"
            />

            {/* نام و قیمت */}
            <div className="flex justify-between items-center">
                <p className="text-text-main font-semibold text-lg">{highlightText(product.name, searchTerm)}</p>
                <p className="font-extrabold text-xl text-primary">{product.price}</p>
            </div>

            {/* توضیحات کوتاه */}
            <p className="text-text-secondary text-sm line-clamp-2">
                {highlightText(product.description, searchTerm)}
            </p>



            {/* دکمه افزودن به سبد خرید */}
            <button
                type="button"
                className="w-full mt-auto bg-accent text-white font-bold py-2 px-4 rounded-lg hover:bg-accent/90 transition-colors duration-300"
                onClick={() => addToCart(product)}
            >
                افزودن به سبد
            </button>
            {/*
            <button
                type="button"
                className="w-full mt-auto bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors duration-300"
                onClick={()=>navigate(/products/{})}
            >
                مشاهده محصول
            </button>
            */}
        </div>
    );
}
