import NewTask from "./NewTask"
import { IconTrash } from '@tabler/icons-react';

export default function Tasks({tasks, onAdd, onDelete}){
    return(
        <section className="flex flex-col gap-2">
            <h2 className="font-semibold text-xl text-wicked-green">Task</h2>
            <NewTask onAdd={onAdd}/>
            {tasks.length === 0 && (
                <p className="text-md text-wicked-green/70">
                    This project does not have any task yet
                </p>

            )}
            {tasks.length > 0 && (
            <ul className="my-2 flex flex-col gap-2 ">
                
                {tasks.map(item => 
                    <li 
                        key={item.id} 
                        className="py-3 px-6 w-full bg-wicked-pink-light/70 text-wicked-green rounded-md flex flex-row justify-between items-center">
                        {item.text}
                        <span>
                            <button 
                                onClick={()=> onDelete(item.id)}
                                className="cursor-pointer">
                                <IconTrash stroke={1.25} size={24} color="#d4537e"/>
                            </button>
                        </span>
                    </li>
                )}
            </ul>

            )}
        </section>
    )
}