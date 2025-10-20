import {useNavigate} from "react-router-dom";
import FeaturedProducts from "../components/FeaturedProducts.jsx";

export default function HomePage() {
    const navigate = useNavigate();

    return (
        <>
        <div className="relative mt-18 w-full  min-h-[70vh] flex items-center justify-center bg-[url('/images/hero.png')] bg-cover bg-center">
            <div className="absolute inset-0 bg-black/40 z-0"></div>
            <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-6 text-white">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl  font-extrabold">
                به فروشگاه سید خوش آمدید!
                </h1>
                <button type="button"
                className=" shadow-lg rounded-xl px-6 py-3 bg-primary inline-flex justify-center items-center hover:bg-primary/85 hover:text-black/50 transition-colors"
                onClick={()=>navigate('/products')}>
                    مشاهده محصولات
                </button>
            </div>
        </div>
            <FeaturedProducts/>
        </>
    );
}