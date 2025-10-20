import {Route, Router, Routes} from "react-router-dom";
import './App.css'
import HomePage from "./pages/HomePage.jsx";
import Layout from "./components/layout/Layout.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import NotificationTestPage from "./pages/NotificationTestPage.jsx";
import NotificationProvider from "./components/Notification/NotificationProvider.jsx";
import NotificationContainer from "./components/Notification/NotificationContainer.jsx";

function App() {
    return(
        <NotificationProvider>
            <Routes>
                <Route path="/" element={<Layout/>} >
                    <Route index element={<HomePage/>} />
                    <Route path="products" element={<ProductsPage/>} />
                    <Route path="aboutus" element={<AboutUs/>} />
                    <Route path="contactus" element={<ContactUs/>}/>
                    <Route path="testNotif" element={<NotificationTestPage/>}/>
                    {/*<Route path="cart" element={<CartPage/>} />*/}
                    <Route path="products/:id" element={<ProductDetailPage/>}/>
                </Route>
            </Routes>
            <NotificationContainer/>
        </NotificationProvider>
    );
}

export default App
