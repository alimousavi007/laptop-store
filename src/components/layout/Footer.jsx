import {Link} from "react-router-dom";

export default function Footer() {
    const linkClass = "block px-2 py-1 rounded hover:text-primary transition-colors hover:bg-gray-700/40";
    const headingClass = "text-primary text-lg mb-2 border-b-[3px] p-1 border-border-color font-bold"
    const copyRightClass = "text-xs text-text-secondary text-center mt-4";
    return (
        <footer className="min-w-screen bg-card text-text-main py-8 mt-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 font-sans">
                <div className="text-text-main text-sm gap-y-6 space-y-3">
                    <h5 className={headingClass}>تماس با ما</h5>
                    <p>
                        آدرس: مشهد - ایران - خراسان
                    </p>
                    <p>
                         شماره تلفن:
                        <a href='tel:01235684'>01235684</a>
                    </p>
                    <p>
                        <a href="mailto:alisfkskfsf@gmail.com">alisfkskfsf@gmail.com</a>
                    </p>
                </div>
                <div className="text-sm text-text-main gap-y-6">
                    <h5 className={headingClass}>لینکهای مرتبط</h5>
                    <ul className="flex flex-col gap-2">
                        <li>
                            <Link to="/" className={linkClass}>خانه</Link>
                        </li>
                        <li>
                            <Link to="/products" className={linkClass}>محصولات</Link>
                        </li>
                        <li>
                            <Link to="/cart" className={linkClass}>سبد خرید</Link>
                        </li>
                        <li>
                            <Link to="/contact" className={linkClass}>تماس با ما</Link>
                        </li>
                        <li>
                            <Link to="/aboutus" className={linkClass}>درباره ما</Link>
                        </li>
                    </ul>
                </div>
                <div className="text-sm text-text-main gap-y-6">
                    <h5 className={headingClass}>ما را در شبکه های اجتماعی دنبال کنید.</h5>
                    <div className="mt-1 inline-flex mx-auto gap-4 justify-center items-center ">
                        <a href="#" target="_blank" aria-label="Instagram" className="hover:opacity-80 hover:border transition-all rounded-full bg-gray-200 p-2">
                            <img src="/images/Copilot_20250928_232512.png" alt="Instagram icon" className="h-9 w-9 object-contain shadow-lg rounded-xl" />
                        </a>
                        <a href="#" target="_blank" aria-label="Telegram" className="hover:opacity-80 hover:border transition-all rounded-full bg-gray-200 p-2">
                            <img src="/images/Copilot_20250929_003411.png" alt="Telegram icon" className="h-9 w-9 object-contain shadow-lg rounded-xl" />
                        </a>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl">
                <hr className="border-border-color border-t mt-6 pt-4" />
                <h6 className={copyRightClass}>فروشگاه سید - تمام حقوق محفوظ است. &copy;</h6>
            </div>
        </footer>);
}