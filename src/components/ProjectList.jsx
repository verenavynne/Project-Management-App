export default function ProjectList({projectList, onSelectedProject, selectedProjectId}){
    return(
        <div className="my-2">
            <ul className="flex flex-col gap-2 w-full">
                {projectList.map(items => {
                    let cssClasses = "flex p-2 rounded-md w-full text-xs md:text-base cursor-pointer text-left"

                    if (items.id === selectedProjectId){
                        cssClasses += " bg-wicked-green-light"
                    }else{
                        cssClasses += " bg-wicked-green hover:bg-wicked-green-light "
                    }
                    return (
                        <li key={items.id}>
                            <button 
                                onClick={() => onSelectedProject(items.id)}
                                className={cssClasses}>
                                {items.title}
                            </button>
                        </li>
    
                    )
                }

                )}
            </ul>
        </div>
    )
}