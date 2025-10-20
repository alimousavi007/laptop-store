import {useState} from "react";
import {useNavigate} from "react-router-dom";

export default function SearchBox({onSearchComplete}) {
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    const search = () =>{
        if(searchTerm){
            navigate(`/products?search=${searchTerm}`);
            setSearchTerm('');
            if(onSearchComplete) onSearchComplete();
        }
    }
    return(
        <div className="relative md:w-64 w-full items-center justify-center border rounded-md px-2 py-1 "
        onClick={(e)=>e.stopPropagation()}>
            <input type="text" placeholder="جستجو در محصولات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e)=>e.key === 'Enter' && search()}
            className="flex-1 bg-transparent focus:outline-none px-2 py-1"/>
            <button type="button" onClick={search}
            className="absolute top-1 left-1 w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-md">
                <img src="/images/magnifier-svgrepo-com.svg" alt="جستجو" className="w-6 h-6 object-contain" />
            </button>
        </div>
    )
}