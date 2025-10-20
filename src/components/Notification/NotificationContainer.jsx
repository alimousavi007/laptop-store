/*
وظیفه‌ی نمایش نوتیفیکیشن‌ها روی صفحه *
بالا سمت راست *
اینجا روی map کردن نوتیفیکیشن‌ها و اضافه کردن انیمیشن تمرکز داریم. *
*/
import {useContext} from "react";
import {NotificationContext} from "./NotificationContext.jsx";
import NotificationItem from "./NotificationItem.jsx";
export default function NotificationContainer() {
    const {notifications, removeNotification} = useContext(NotificationContext);

    return(
        <div className="fixed top-4 right-4 flex flex-col gap-2 z-50">
            {notifications.map((n) => (
                <NotificationItem
                    key={n.id}
                    {...n}
                    onClose={() => removeNotification(n.id)}
                />
            ))}
        </div>
    )
}