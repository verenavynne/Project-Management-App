import { useRef } from "react"

export default function NewTask({onAdd}){
    const task = useRef()

    function handleAddTask(){
        const newTask = task.current.value
        if(newTask.trim()===""){
            return;
        }
        onAdd(newTask)
        task.current.value = ''
    }
    return(
        <div className="flex items-center gap-4">
            <input ref={task} type="text" className="w-6/7 bg-white/80 border border-wicked-pink/70 rounded-lg px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-wicked-pink focus:border-wicked-pink transition-all placeholder:text-gray-300" />
            <button 
                onClick={handleAddTask}
                className="bg-wicked-green rounded-md py-2 px-3 text-stone-50 hover:bg-wicked-green-light cursor-pointer">Add Task</button>
        </div>
    )
}