import emptyStateImg from '../assets/empty-state.png'

export default function NoProjectSelected({handleClickAddNewProject}){
    return (
        <div className='my-6 w-[80%] flex flex-col gap-2 justify-center items-center px-3'>
            <img 
                className='w-[150px] h-auto object-cover'
                src={emptyStateImg} 
                alt="No Project Selected" />
            <h2 className='font-bold text-xl text-wicked-green'>
                No Project Selected
            </h2>
            <p className='text-sm text-wicked-pink mb-3'>Select a project or get started with a new one</p>
            <p>
                <button 
                    className='bg-wicked-green rounded-md py-2 px-3 text-stone-50 hover:bg-wicked-green-light cursor-pointer'
                    onClick={handleClickAddNewProject}
                >
                    Create new project
                </button>
                
            </p>
        </div>
    )
}