export default function Input({ref, label, isTextArea, ...props}){
    return (
        <p className="flex flex-col">
            <label className="block text-wicked-green font-medium text-sm mb-1 tracking-wide">{label}</label>
            {isTextArea ? 
                <textarea ref={ref}
                    className="w-full bg-white/80 border border-wicked-pink/70 rounded-lg px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-wicked-pink focus:border-wicked-pink transition-all placeholder:text-gray-300 h-28 resize-none"
                    {...props} 
                /> : 
                <input ref={ref}
                    className="w-full bg-white/80 border border-wicked-pink/70 rounded-lg px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-wicked-pink focus:border-wicked-pink transition-all placeholder:text-gray-300"
                    {...props}
                /> 
            }

        </p>
    )
}