import { useEffect, useState } from 'react'
import './App.css'
import NewProject from './components/NewProject'
import Sidebar from './components/Sidebar'
import NoProjectSelected from './components/NoProjectSelected';
import SelectedProject from './components/SelectedProject';

const INITIAL_STATE = {
  selectedProjectId: undefined,
  projects: [],
  tasks: [],
};

function App() {
  const [projectState, setProjectState] = useState(() => {
    const storedState = localStorage.getItem('projects');

    return storedState
      ? JSON.parse(storedState)
      : INITIAL_STATE;
  });

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projectState))
  },[projectState])

  function handleAddTask(text){
    setProjectState(prev => {
      const taskId = Math.random()
      const newTask = {
        text: text,
        projectId: prev.selectedProjectId,
        id: taskId
      };

      return{
        ...prev,
        tasks: [...prev.tasks, newTask]
      }
    })
  }

  function handleDeleteTask(deletedId){
    setProjectState(prev => {
      return{
        ...prev,
        tasks: prev.tasks.filter(prevTask => prevTask.id !== deletedId)
      }
    })
  }

  function handleClickAddNewProject(){
    setProjectState(prev => {
      return{
        ...prev,
        selectedProjectId: null
      }
    })
  }

  function handleCancelAddNewProject(){
    setProjectState(prev => {
      return{
        ...prev,
        selectedProjectId: undefined
      }
    })
  }

  function handleSelectedProject(projectId){
    setProjectState(prev => {
      return{
        ...prev,
        selectedProjectId: projectId
      }
    })
  }

  function handleAddNewProject(projectData){
    setProjectState(prev => {
      const newProject = {
        ...projectData,
        id: Math.random()
      };

      return{
        ...prev,
        selectedProjectId: undefined,
        projects: [...prev.projects, newProject]
      }
    })
  }

  function handleDeleteProject(){
    setProjectState(prev => {
      return{
        ...prev,
        selectedProjectId: undefined,
        projects: prev.projects.filter(prevProjects => prevProjects.id !== projectState.selectedProjectId)
      }
    })
  }

  const selectedProject = projectState.projects.find(project => project.id === projectState.selectedProjectId)
  const selectedTasks = projectState.tasks.filter(tasks => tasks.projectId === projectState.selectedProjectId)

  let content =
    <SelectedProject 
      project={selectedProject} 
      onDelete={handleDeleteProject} 
      onAddTask={handleAddTask}
      onDeleteTask={handleDeleteTask}
      tasks={selectedTasks}
    />;

  if(projectState.selectedProjectId === undefined){
    content=<NoProjectSelected handleClickAddNewProject={handleClickAddNewProject}/>
  }else if(projectState.selectedProjectId === null) {
    content = <NewProject onAdd={handleAddNewProject} onCancel={handleCancelAddNewProject}/>
  }

  return (
    <>
      <main className='h-screen flex gap-8 flex-row w-full'>
        <Sidebar 
          handleClickAddNewProject={handleClickAddNewProject} 
          projectList={projectState.projects}
          onSelectedProject={handleSelectedProject}
          selectedProjectId={projectState.selectedProjectId}
          />
        {content}
        
      </main>
    </>
  )
}

export default App
