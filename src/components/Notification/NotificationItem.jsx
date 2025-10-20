/*
هر نوتیفیکیشن جداگانه. *

ظاهر (UI) برای success, error, warning, info. *

دکمه بستن (در صورت closable). *

* auto-dismiss اگر duration داشت.
 */
export default function NotificationItem({ id, type,message, closeable, onClose })  {
    const bgColor = (type) =>{
        switch (type) {
            case 'success':
                return  "bg-green-300";
            case 'error':
                return "bg-red-300";
            case 'warning':
                return "bg-yellow-300";
            case 'info':
                return "bg-blue-300";

        }
    }
    const shadowColor = (type) =>{
        switch (type) {
            case 'success':
                return  "shadow-green-300/60";
            case 'error':
                return "shadow-red-300/60";
            case 'warning':
                return "shadow-yellow-300/60";
            case 'info':
                return "shadow-blue-300/60";

        }
    }

    return(
        <div key={id} className={`${bgColor(type)} relative flex justify-center items-center flex-col px-6 py-3 rounded-lg ${shadowColor(type)} shadow-lg hover:scale-102 transition-all duration-200 ease-in-out hover:cursor-pointer`} >
             <p  className={"text-md font-sans flex flex-row justify-between"}>
                 {message}
             </p>
            {closeable &&
                <button type="button" onClick={onClose}
                className="absolute text-center top-0.5 right-1 text-2xl  font-bold hover:text-white/80">&times;</button>
            }
        </div>
    )
}