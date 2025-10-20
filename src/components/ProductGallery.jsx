import {useEffect, useMemo, useState} from "react";

export default function ProductGallery({images, name}) {
    // حالت‌ها
    const [normalizedImages, setNormalizedImages] = useState([]);
    const [selectedImage, setSelectedImage] = useState(null);
    const [isLoading, setIsLoading] = useState(true)
    const [hasError, setHasError] = useState(false);

    // تابع نرمال‌سازی ورودی
    const normalizeImages = (images) => {
        // اگر آرایه نیست → مقدار خالی برگردون
        if (!Array.isArray(images)) {
            console.warn("images prop is not an array:", images);
            return [];
        }

        // آرایه موقت برای نگهداری تصاویر تمیز
        const cleanedImages = images.filter(Boolean).map(
            (image, index) => {
                if (typeof image === "string") {
                    return {
                        src: String(image),
                        alt: name || "تصویر محصول",
                        id: index,
                    };
                } else if (typeof image === "object" && image.src) {
                    return {
                        src: String(image.src),
                        alt: image.alt || name || "تصویر محصول",
                        id: image.id ?? index,
                    };
                }
                return null;
            }).filter(Boolean);

        // حذف مقادیر تکراری (بر اساس src)

        const seen = new Set();

        return cleanedImages.filter((img) => {
            if (!img.src || seen.has(img.src)) return false;
            seen.add(img.src);
            return true;
        });
    }

        const normalized = useMemo(
            () => normalizeImages(images)
            , [images, name]);

        // نرمال‌سازی وقتی prop تغییر کنه
        useEffect(() => {
            setIsLoading(true);

            const result = normalized;
            setNormalizedImages(result);

            // اگر هیچ تصویر نداریم → reset
            if (result.length === 0) {
                setSelectedImage(null);
                setIsLoading(false);
                return;
            }

            // اگر انتخاب فعلی حذف شده یا وجود نداره → اولی رو انتخاب کن
            const stillExists = result.some(
                (img) => img.src === selectedImage?.src
            );

            if (!stillExists) setSelectedImage(result[0]);
            setIsLoading(false);
        }, [normalized]);

        useEffect(
            () => {
                if (!selectedImage?.src) return;

                const img = new Image();
                img.src = selectedImage?.src;

                img.onload = () => {
                    setIsLoading(false);
                    setHasError(false);
                };

                img.onerror = () => {
                    setIsLoading(false);
                    setHasError(true);
                };

                //پاکسازی هنگام تغییر تصویر
                return () => {
                    img.onload = null;
                    img.onerror = null;
                    img.src = '';
                };
            }, [selectedImage]);

        return (
            <section className="flex flex-col items-center gap-4 border p-4 rounded-xl shadow-lg">
                {/* بخش نمایش اصلی */}
                <div
                    aria-live="polite"
                    className="w-64 h-64 lg:w-96 lg:h-96 flex items-center justify-center bg-gray-100 rounded-xl"
                >
                    {isLoading && (
                        <p className="animate-pulse text-gray-500 font-bold">
                            در حال بارگذاری...
                        </p>
                    )}

                    {!isLoading && hasError && (
                        <div className="flex flex-col items-center justify-center text-gray-500">
                            <span>🚫</span>
                            <small>تصویر یافت نشد</small>
                        </div>
                    )}

                    {!isLoading && !hasError && normalizedImages.length > 0 && (
                        <img
                            src={selectedImage?.src}
                            alt={selectedImage?.alt}
                            className="object-cover w-full h-full rounded-xl"
                        />
                    )}
                </div>

                {/* بخش تامب‌ها */}
                {!isLoading && !hasError && normalizedImages.length > 0 && (
                    <div className="flex justify-center gap-1 lg:gap-3 overflow-x-auto">
                        {normalizedImages.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setSelectedImage(item)}
                                aria-pressed={selectedImage?.src === item.src}
                                aria-current={selectedImage?.src === item.src}
                                className={`border rounded-md overflow-hidden cursor-pointer transition-all duration-200 ${
                                    selectedImage?.src === item.src
                                        ? "border-blue-500 scale-105 shadow-md"
                                        : "border-transparent opacity-80 hover:opacity-100"
                                }`}
                            >
                                <img
                                    src={item.src}
                                    alt={item.alt}
                                    className="w-20 h-20 object-cover"
                                />
                            </button>
                        ))}
                    </div>
                )}
            </section>
        );
    }
