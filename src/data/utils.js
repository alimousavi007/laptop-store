
export const priceFormatter = new Intl.NumberFormat("fa-IR",{
        style: 'currency',
        currency:'IRR',
        maximumFractionDigits:0
    });

export const convertToLatinDigits = (input) =>{
        if(input === null || input === undefined || input === ''){
            return "";
        }

        const digitMap = {
            '۰': '0', '١': '1', '۱': '1', '٢': '2', '۲': '2',
            '٣': '3', '۳': '3', '٤': '4', '۴': '4', '٥': '5',
            '۵': '5', '٦': '6', '۶': '6', '٧': '7', '۷': '7',
            '٨': '8', '۸': '8', '٩': '9', '۹': '9'
        };


        return String(input).split('')
            .map(
                (char) =>{
                    if(digitMap[char]){
                        return digitMap[char];
                    }else{
                        return char;
                    }
                    /*.map(char => digitMap[char] ?? char).join('');*/
                }).join('');

    };

export const normalizePrice = (price) =>{
        if(price === null || price === undefined){
            return 0;
        }
        const  converted = convertToLatinDigits(price);
        const cleaned = converted.replace(/[^\d]/g, '');
        const numericPrice = Number.parseInt(cleaned,10);

        return Number.isFinite(numericPrice) ? numericPrice : 0;

    };
export const safeParseInt = (value,fallback = 0) =>{
    if(value === null || value === undefined) return fallback;

    const normalizedValue = convertToLatinDigits(String(value)).replace(/[^\d]/g, '');
    const num = Number.parseInt(normalizedValue, 10);
    return Number.isFinite(num) ? value : fallback;
}

