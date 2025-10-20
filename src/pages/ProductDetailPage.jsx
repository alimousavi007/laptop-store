import {useParams} from "react-router-dom";
import {useContext, useEffect, useMemo} from "react";
import validateAndNormalizeProducts from "../data/validateProducts.js";
import {NotificationContext} from "../components/Notification/NotificationContext.jsx";
import ProductGallery from "../components/ProductGallery.jsx";

export default function ProductDetailPage() {
    const notification = useContext(NotificationContext);

    const params = useParams();
    const paramID = Number(params.id);
    const{normalizedProducts} = useMemo(
        ()=> validateAndNormalizeProducts()
    ,[]);

    const currentProduct = normalizedProducts.find(product => product.id === paramID);

    useEffect(() => {

            if (isNaN(paramID)) {
                notification.addNotification({
                    type: "error",
                    message: "شناسه محصول نامعتبر است!",
                    duration: 5000,
                    closeable: true,
                    autoClose: true,
                });
                return;
            } else if (!currentProduct) {
                notification.addNotification({
                    type: "error",
                    message: `محصول با شناسه ${paramID} پیدا نشد!`,
                    duration: 5000,
                    closeable: true,
                    autoClose: true,
                });
            }

    }, [paramID, currentProduct]);

    if(!currentProduct) {
        return (
            <section className="mt-16">
                <ProductGallery images = {currentProduct.gallery} name={currentProduct.name} />
            </section>
        )
    }
}