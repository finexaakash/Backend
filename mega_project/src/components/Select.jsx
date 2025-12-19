import React,{useId} from "react";
function Select({
    options = [], // Added default empty array for safety
    label,
    className = "", // Added default empty string for safety
    ...props
},ref){
    const id=useId()
    return(
        <div className="w-full">
            {/* FIX 1: Added label content */}
            {label && <label htmlFor={id} className="inline-block mb-1 pl-1">{label}</label>}
            
            <select 
            {...props}
            id ={id}
            ref ={ref}
            className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50
                 duration-200 border border-gray-200 w-full ${className}
                 `}>
                    {/* FIX 2: Added option content */}
                    {/* Ensure options is an array before mapping */}
                    {options && Array.isArray(options) && options.map((option)=>(
                        <option key={option} value={option}>
                            {option} 
                        </option>
                    ))}
                 </select>
            
            {/* FIX 3: Removed residual "Select" text */}
        </div>
    )
}
export default React.forwardRef(Select)