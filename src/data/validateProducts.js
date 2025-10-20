import {products} from "./products.js";
import {normalizePrice, safeParseInt} from "./utils.js";

export default function validateAndNormalizeProducts() {

    const summary = {
        total: 0,
        corrected: 0,
        warnings: [],
        errors: [],
    };


    if (!Array.isArray(products)) {
        console.error("آرایه محصولات نامعتبر است!");
        summary.errors.push(
            ` آرایه محصولات معتبر نیست!`
        );
        throw new Error("فایل محصولات باید به صورت یک آرایه باشد!");
    }
    if (products.length === 0) {
        console.warn("هیچ محصولی نداری!");
        return {normalizedProducts: [], summary:null};
    }

    const clonedProducts = structuredClone(products); //آرایه به طور کامل کپی کن

    const normalizedProducts = clonedProducts.map(product => {

        //id validation
        if(typeof product.id === "string"){
            product.id = safeParseInt(product.id);
            summary.warnings.push(
                `شناسه محصول ${product.name} اصلاح و به عدد تبدیل شد.`
            );
            summary.corrected++;
        }else if(typeof product.id !=="number"){
            summary.errors.push(
                `شناسه ${product.id || product.name} نامعتبر است!`
            );
            product.id = Date.now();//شناسه موقت بهش بدیم تا بقیه تابع درست کار کنه
        }
        if(!Number.isFinite(product.id) || product.id <= 0){
            summary.errors.push(
                `شناسه ${product.id || product.name} نامعتبر است!`
            );
            //summary.corrected++;
        }
        //stock validations
        if(product.stock === undefined || product.stock === null){
            product.stock = 0;
            summary.warnings.push(`محصول ${product.name || product.id} فاقد stock بود، مقدار 0 جایگزین شد.`);
            //summary.corrected++;
        }

        if(typeof (product.stock) !=="number"){
            const parsedNumber = safeParseInt(product.stock);
            if(!Number.isFinite(parsedNumber)){
                summary.errors.push(`فیلد استوک محصول ${product.name || product.id} حتما باید عدد باشد`);
                product.stock =0;
            }else{
                product.stock = parsedNumber;
            }
            summary.corrected++;
        }

        if(product.stock < 0){
            product.stock = 0;
            summary.corrected++;
            summary.warnings.push(`مقدار محصول ${product.name || product.id} نمیتواند کمتر از 0 باشد. مقدار به 0 تغییر یافت.`);
        }
        if(product.stock > 9999){
            product.stock = Math.max(0, Math.min(product.stock, 9999));
            summary.warnings.push(`مقدار موجودی محصول ${product.name || product.id} به مقدار ${product.stock} تغییر یافت.`);
            summary.corrected++;
        }


        //lowStockThreshold validations
        if(product.lowStockThreshold === undefined || product.lowStockThreshold === null){
            product.lowStockThreshold = 3;
            //summary.corrected++;
            summary.warnings.push(`محصول ${product.name || product.id} فاقد آستانه پایین بود، مقدار 3 جایگزین شد.`);
        }
        if(product.stock > 0 && product.lowStockThreshold >= product.stock){
            product.lowStockThreshold = Math.max(1, Math.floor(product.stock/2));
            summary.corrected++;
            summary.warnings.push(
                `مقدار آستانه پایین محصول ${product.name || product.id} بیشتر از موجودی انبار محصول بود و اصلاح شد.`
            );
        }else if(product.lowStockThreshold < 0 || typeof (product.lowStockThreshold) !=="number" ){
            product.lowStockThreshold = 3;
            //summary.corrected++;
            summary.warnings.push(
                `مقدار آستانه پایین محصول ${product.name || product.id} اصلاح شد.`
            );
        }
        //price validations
        if(typeof product.price === "string"){
            product.price = normalizePrice(product.price);
            //product.price = priceFormatter.format(product.price);
            summary.warnings.push(
                `قیمت محصول ${product.name || product.id} بصورت رشته متنی بود و به عدد تبدیل شد.`
            );
            summary.corrected++;
        }else if (typeof product.price !== "number" || product.price < 0 || Number.isNaN(product.price)) {
            product.price = 0;
            summary.warnings.push(`قیمت محصول ${product.name || product.id} نامعتبر بود و به ۰ تنظیم شد.`);
            summary.corrected++;
        }
        //name validations
        const rawName = typeof product.name === "string" ? product.name : "";
        product.name = rawName.trim() || "محصول بدون نام";

        if (product.name === "محصول بدون نام") {
            summary.warnings.push(`محصول با شناسه ${product.id} بدون نام بود، اصلاح نام صورت پذیرفت.`);
            summary.corrected++;
        }
        //gallery validations
        if(!Array.isArray(product.gallery) || product.gallery.length === 0) {
            const hasImage = typeof product.image === "string" && product.image.trim() !== "";
            product.gallery = hasImage ? [product.image] : [];
            const msg = hasImage
                ? `گالری محصول ${product.name || product.id} خالی بود و از تصویر اصلی استفاده شد.`
                : `محصول ${product.name || product.id} بدون گالری است!`;
            summary.warnings.push(msg);
            summary.corrected++;
        }
        //description validations
        const rawDescription = typeof product.description === "string" ? product.description : "";
        product.description = rawDescription.trim() || "توضیحات در دسترس نیست!";
        if(product.description === "توضیحات در دسترس نیست!"){
            summary.warnings.push(
                `برای محصول ${product.name || product.id} توضیحات مناسبی در فایل مربوطه وارد کنید.`
            );
            summary.corrected++;
        }

        summary.total++;
        return product;
    });
    return {normalizedProducts, summary:Object.freeze(summary)};
}