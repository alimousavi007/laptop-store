import {useContext} from "react";
import {NotificationContext} from "../components/Notification/NotificationContext.jsx";

export default function NotificationTestPage() {
    const {addNotification} = useContext(NotificationContext);

    return (
        <div className="flex flex-row mt-16 py-3 px-4 gap-4 bg-card shadow-lg rounded-md justify-center">
            <button type={"button"} className= "bg-blue-400 rounded-md px-5 py-2 hover:bg-blue-300 hover:shadow-lg"
            onClick={
                () => addNotification(
                    {type: "info",
                    message: "This is Informational Notification",
                    autoClose:true,
                    duration:4000,
                    closeable: true}
                )
            }>
                Info
            </button>
            <button type={"button"} className= "bg-yellow-400 rounded-md px-5 py-2 hover:bg-blue-300 hover:shadow-lg"
                    onClick={
                        () => addNotification(
                            {type: "warning",
                                message: "This is warning Notification",
                                autoClose:false,
                                duration:4000,
                                closeable: true}
                        )
                    }>
                Warning
            </button>
            <button type={"button"} className= "bg-red-400 rounded-md px-5 py-2 hover:bg-blue-300 hover:shadow-lg"
                    onClick={
                        () => addNotification(
                            {type: "error",
                                message: "This is error Notification",
                                autoClose:true,
                                duration:10000,
                                closeable: false}
                        )
                    }>
                Error
            </button>
            <button type={"button"} className= "bg-green-400 rounded-md px-5 py-2 hover:bg-blue-300 hover:shadow-lg"
                    onClick={
                        () => addNotification(
                            {type: "success",
                                message: "This is success Notification",
                                autoClose:true,
                                duration:10000,
                                closeable: true}
                        )
                    }>
                Success
            </button>
        </div>
    );
}