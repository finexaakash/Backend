import React, { useId } from "react"; // <--- FIX 1: Imported useId
const Input = React.forwardRef(function Input({
    label,
    type = "text",
    className ="",
    ...props
},ref){
    const id= useId()
    return (
        <div className="w-full">
            {label && <label className="inline-block mb-1 pl-1"
            htmlFor={id}> {/* <--- FIX 2: Changed htmlFor to use the generated 'id' */}
                {label}
            </label>
        }
        <input type={type}
        className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`} 
        ref={ref}
        {...props}
        id={id} // This correctly links to the label via 'id'
        />
        
        </div>
    )
})
export default Input