import ProjectList from "./ProjectList"

export default function Sidebar({handleClickAddNewProject, projectList, onSelectedProject, selectedProjectId}){
    return (
        <>
        <aside className="my-6 bg-wicked-green rounded-r-xl px-5 py-16 gap-5 text-stone-50 w-[20%] md:w-72 flex flex-col">
            <h1 className="font-bold uppercase md:text-xl ">Your Projects</h1>
            <button 
                className="bg-wicked-green-light p-2 rounded-md w-1/2 text-xs md:text-base hover:bg-wicked-green-mid cursor-pointer" 
                onClick={handleClickAddNewProject}
            >
                + Add Project
            </button>
            <ProjectList 
                projectList={projectList} 
                onSelectedProject={onSelectedProject} 
                selectedProjectId={selectedProjectId}/>
        
        </aside>
        </>
    )
}