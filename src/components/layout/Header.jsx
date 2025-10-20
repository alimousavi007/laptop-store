import {useContext, useEffect, useMemo, useState} from "react";
import { CartContext } from "../../context/CartContext.jsx";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SearchBox from "../SearchBox.jsx";

export function Header() {
    const cartCtx = useContext(CartContext);
    const navigate = useNavigate();
    const location = useLocation();

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const linkClass =
        "rounded-lg px-2 py-1 text-text-main hover:bg-primary/40 transition-colors font-medium font-sans";
    const isActive = (path) => location.pathname === path;

    if (!cartCtx) {
        console.warn("CartProvider returned no cart.");
    }

    const { cartItems = [] } = cartCtx;
    const totalCartItems = useMemo(() => {
        return (cartItems || []).reduce(
            (total, item) => total + (Number(item.quantity) || 0),
            0
        );
    }, [cartItems]);
    const totalPrice = useMemo(() => {
        return (cartItems || []).reduce((total, item) => {
            const price = Number(item?.price) || 0;       // محافظت در برابر undefined / string
            const qty = Number(item?.quantity) || 1;     // اگر quantity نداشت، 1 فرض کن
            return total + price * qty;
        }, 0);
    }, [cartItems]);
    const formattedPrice = useMemo(
        () => Intl.NumberFormat("fa-IR",{maximumFractionDigits:0} ).format(totalPrice),[totalPrice]);
useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
        document.body.style.overflow = "";
    }
},[isMenuOpen])


    return (
        <header className="fixed top-0 right-0 left-0 z-50 h-auto w-full min-w-screen drop-shadow bg-white/80 py-3 px-4 backdrop-blur-sm flex justify-between items-center">
            {/* logo + menu */}
            <div className="flex items-center gap-x-6">
                <img
                    src="/images/logo.png"
                    alt="website logo"
                    className="w-12 h-12 object-cover md:w-16 md:h-16"
                />

                {/* hamburger (only mobile) */}
                <button
                    type="button"
                    className="md:hidden flex"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-expanded={isMenuOpen} aria-controls="mobile-menu" aria-label="باز/بستن منو">
                    <img
                        src="/images/hamburger-svgrepo-com.svg"
                        alt="menu"
                        className="w-8 h-8 object-cover hover:translate-y-1 transition-transform"
                    />
                </button>
            </div>

            {/* nav menu */}
            <div className={`${isMenuOpen ? "fixed inset-0 z-[9999] bg-black/50 md:static md:bg-transparent" : "hidden md:block"}`}
            onClick={()=>setIsMenuOpen(false)}>
                <nav>
                    <ul
                        className={`
                z-60 fixed top-0 right-0 h-screen w-3/4 bg-white shadow-lg flex flex-col gap-y-4 px-6 pt-16 transform transition-transform duration-300 ease-in-out
                ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
                md:static md:flex md:flex-row md:items-center md:gap-x-6 md:bg-transparent md:shadow-none md:translate-x-0 md:h-auto md:w-auto md:p-0
              `}
                    >
                        {/* close btn (only mobile) */}
                        <button
                            type="button"
                            className="absolute top-3 right-3 md:hidden"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <img
                                src="/images/close-square-svgrepo-com.svg"
                                alt="close"
                                className="w-8 h-8 object-cover"
                            />
                        </button>

                        <li>
                            <Link
                                to="/"
                                onClick={() => setIsMenuOpen(false)}
                                className={`${linkClass} ${
                                    isActive("/") ? "bg-primary/50 text-white" : ""
                                }`}
                            >
                                خانه
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/products"
                                onClick={() => setIsMenuOpen(false)}
                                className={`${linkClass} ${
                                    isActive("/products") ? "bg-primary/50 text-white" : ""
                                }`}
                            >
                                محصولات
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/aboutUs"
                                onClick={() => setIsMenuOpen(false)}
                                className={`${linkClass} ${
                                    isActive("/aboutUs") ? "bg-primary/50 text-white" : ""
                                }`}
                            >
                                درباره ما
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/contactUs"
                                onClick={() => setIsMenuOpen(false)}
                                className={`${linkClass} ${
                                    isActive("/contactUs") ? "bg-primary/50 text-white" : ""
                                }`}
                            >
                                تماس با ما
                            </Link>
                        </li>
                        {/* search */}
                        <SearchBox onSearchComplete={()=>setIsMenuOpen(false)}/>
                        {/* cart */}
                        <li className={"relative mt-4 md:hidden"}>
                            <Link to={'/cart'}>
                                <img src="/images/shopping-cart-svgrepo-com.svg" alt="سبد خرید" className=" w-6 h-6  object-cover"/>
                                {totalCartItems > 0 ? (
                                    <span className="absolute -right-1 -top-1 text-xs text-black bg-accent rounded-full px-1">
                                        {totalCartItems}

                                        <p>
                                        مجموع : {formattedPrice}
                                    </p>
                                    </span>
                                ) : null}
                            </Link>
                        </li>
                    </ul>

                </nav>
            </div>

            {/* search + cart */}
            <div className="flex items-center gap-x-4">

                <button
                    type="button"
                    className="relative bg-gray-50 p-2 rounded-full hover:bg-primary/20"
                    onClick={() => navigate("/cart")}
                >
                    <img
                        src="/images/shopping-cart-svgrepo-com.svg"
                        alt="cart"
                        className="relative w-6 h-6 object-contain"
                    />
                    {totalCartItems > 0 ? (
                        <span className="absolute -right-1 -top-1 text-xs text-black bg-accent rounded-full px-1">
                        {totalCartItems}
                        </span>
                    ) : null}
                </button>
            </div>
        </header>
    );
}
