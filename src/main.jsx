import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom";
import FilterProvider from "./context/FilterProvider.jsx";
import CartProvider from "./context/CartProvider.jsx";
import NotificationProvider from "./components/Notification/NotificationProvider.jsx";

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <NotificationProvider>
                <CartProvider>
                    <FilterProvider>
                        <App/>
                    </FilterProvider>
                </CartProvider>
            </NotificationProvider>
        </BrowserRouter>
    </StrictMode>
)
