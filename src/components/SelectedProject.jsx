import Tasks from "./Tasks";

export default function SelectedProject({project, onDelete, onAddTask, onDeleteTask, tasks}){
    const formattedDate = new Date(project.dueDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    return (
        <div className="my-12 w-1/2 flex flex-col">
            <header className="w-full">
                <div className="flex flex-row justify-between">
                    <h1 className="font-bold text-2xl text-wicked-green">{project.title}</h1>
                    <button onClick={onDelete} className="text-wicked-green hover:text-wicked-green-light/50 cursor-pointer">Delete</button>
                </div>
                <hr className="bg-wicked-green my-4" />
                <p className="text-wicked-green-mid/40 text-lg">{formattedDate}</p>
                <p className="text-wicked-green text-lg whitespace-pre-wrap">{project.description}</p>
            </header>
            <hr className="bg-wicked-green my-4" />
            <Tasks tasks={tasks} onAdd={onAddTask} onDelete={onDeleteTask}/>
        </div>
    )
}