/*
* یک کامپوننت Provider که Context رو در کل اپ در دسترس قرار میده. *
تمام state و منطق مدیریت نوتیفیکیشن‌ها اینجاست. *
همینجا محدودیت ۳ نوتیفیکیشن همزمان رو هم پیاده می‌کنیم (FIFO). *
* */
import {NotificationContext} from "./NotificationContext.jsx";
import {useRef, useMemo, useEffect,useCallback, useState} from "react";
import {v4 as uuidv4} from "uuid";

export default function NotificationProvider({ children }) {
    const [notifications, setNotifications] = useState([]);
    const timersRef = useRef({}); // نگهدارنده‌ی timeout ids بر اساس id

    /*
    * clear refrence timer
    * remove notification
    * */
    const removeNotification = useCallback((currentNotifId)=>{
        clearTimeout(timersRef.current[currentNotifId]);
        delete timersRef.current[currentNotifId];

        setNotifications( prev => prev.filter(n => n.id !== currentNotifId));
    },[setNotifications]);

    /*
    * when provider unmounts, clears all timers, for preventing memory leaks.
    * */
    useEffect(()=>{
        return () =>{
            Object.values(timersRef.current).forEach(clearTimeout);
            timersRef.current = {};
        }
    },[]);

    /*
    * create a new notification (using uuid for id)
    * if notifs > 3, FIFO, first in first out.
    * auto close notifs after duration.
    * */
    const addNotification = useCallback(({type="info", message, autoClose=true, duration= 4000, closeable=true}) => {
        const id = uuidv4();
        const notif ={
            id,
            type,
            message,
            autoClose,
            duration,
            closeable,
            createdAt: Date.now(),
        };
        setNotifications( prev =>{
            const next = [...prev, notif];
            if(next.length >3) {
                const removed = next.shift();
                if(timersRef.current[removed.id]) {
                    clearTimeout(timersRef.current[removed.id]);
                    delete timersRef.current[removed.id];
                }
            }
            return next;
        });

        if (autoClose) {
            timersRef.current[id] = setTimeout(() => {
                removeNotification(id);
            },duration);
        }
    }, [removeNotification]);

    const value = useMemo(
        ()=>({
            notifications,
                addNotification,
                removeNotification
        }),[addNotification, removeNotification, notifications]);

    return(
        <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
    )
}