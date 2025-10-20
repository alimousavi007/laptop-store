import { useContext } from "react";
import { FilterContext } from "../context/FilterContext.jsx";
import { categories } from "../data/categories.js"; // داده‌های دسته‌بندی را وارد می‌کنیم

export default function CategoryFilter() {
    // ۱. تمام مقادیر و توابع مورد نیاز را از کانتکست می‌خوانیم
    const {
        selectedCategory,
        setSelectedCategory,
        selectedSubCategory,
        setSelectedSubCategory
    } = useContext(FilterContext);

    // ۲. آبجکت دسته‌بندی فعال را پیدا می‌کنیم تا به زیرمجموعه‌هایش دسترسی داشته باشیم
    const activeCategory = categories.find(cat => cat.id === selectedCategory);

    // ۳. استایل‌های شرطی را برای خوانایی بهتر در متغیرها تعریف می‌کنیم
    const baseButtonClass = "px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-300";
    const inactiveButtonClass = "bg-card/50 text-text-secondary hover:bg-card";
    const activeButtonClass = "bg-primary text-white";

    return (
        <div className="w-full bg-card/50 p-4 rounded-xl shadow-md mb-8">
            {/* ردیف دسته‌بندی‌های اصلی */}
            <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-text-main mr-4">دسته‌بندی:</span>
                <button
                    onClick={() => {
                        setSelectedCategory(null);
                        setSelectedSubCategory(null);
                    }}
                    className={`${baseButtonClass} ${selectedCategory === null ? activeButtonClass : inactiveButtonClass}`}
                >
                    همه محصولات
                </button>
                {categories.map(category => (
                    <button
                        key={category.id}
                        onClick={() => {
                            setSelectedCategory(category.id);
                            setSelectedSubCategory(null); // با انتخاب دسته‌بندی جدید، زیرمجموعه ریست می‌شود
                        }}
                        className={`${baseButtonClass} ${selectedCategory === category.id ? activeButtonClass : inactiveButtonClass}`}
                    >
                        {category.name}
                    </button>
                ))}
            </div>

            {/* ردیف زیرمجموعه‌ها (فقط در صورت وجود نمایش داده می‌شود) */}
            {activeCategory && activeCategory.subcategories && (
                <div className="mt-4 pt-4 border-t border-border-color flex flex-wrap items-center gap-2">
                    <span className="font-bold text-text-main mr-4">زیرمجموعه:</span>
                    {activeCategory.subcategories.map(subCat => (
                        <button
                            key={subCat}
                            onClick={() => setSelectedSubCategory(subCat)}
                            className={`${baseButtonClass} ${selectedSubCategory === subCat ? activeButtonClass : inactiveButtonClass}`}
                        >
                            {subCat}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}