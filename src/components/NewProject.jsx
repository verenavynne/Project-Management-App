import { useRef } from "react";
import Input from "./Input";
import Modal from "./Modal";
import { IconAlertTriangle } from '@tabler/icons-react';

export default function NewProject({onAdd, onCancel}){
    const modal = useRef();

    const titleRef = useRef();
    const descriptionRef = useRef();
    const dueDateRef = useRef();

    function handleSaveProject(){
        const enteredTitle = titleRef.current.value;
        const enteredDescription = descriptionRef.current.value;
        const enteredDueDate = dueDateRef.current.value;

        // validation
        if(enteredTitle.trim() === "" || enteredDescription.trim() === "" || enteredDueDate.trim() === ""){
            modal.current.open();
            return;
        }

        const project = {
            title: enteredTitle,
            description: enteredDescription,
            dueDate: enteredDueDate 

        }

        onAdd(project)
    }

    return(
        <>
        <Modal ref={modal} buttonCaption="Okay">
            <div className="flex flex-col gap-2 bg-wicked-pink-light/45 p-7 items-center justify-center">
                <div className="rounded-full p-2 border-wicked-pink-deep border-1 bg-stone-50 h-fit w-fit">
                    <IconAlertTriangle size={24} color="#d4537e" stroke={1.5} />
                </div>
                <h2 className="font-semibold text-lg text-wicked-pink-deep">Invalid Input</h2>
                <p className="text-md text-wicked-pink-deep">Oops... looks like you forgot to enter a value</p>

            </div>
            <p className="text-md text-wicked-pink-deep t p-5">Please make sure you provide a valid input for every value</p>
        </Modal>
        <div className="my-12 w-1/2 flex flex-col gap-4 justify-content-center">
            <h2 className="font-bold text-2xl text-wicked-green my-2">Add New Project</h2>
            <div className="flex flex-col gap-2">
                <Input type="text" label="Title" ref={titleRef}/>
                <Input label="Description" isTextArea={true} ref={descriptionRef}/>
                <Input type="date" label="Due Date" ref={dueDateRef}/>
            </div>
            <menu className="flex flex-row gap-3 justify-end items-center">
                <li>
                    <button 
                        onClick={onCancel}
                        className="text-wicked-green hover:text-wicked-green-light cursor-pointer">
                        Cancel
                    </button>
                </li>
                <li>
                    <button 
                        onClick={handleSaveProject}
                        className="bg-wicked-green rounded-md py-2 px-3 text-stone-50 hover:bg-wicked-green-light cursor-pointer">
                        Save
                    </button>
                </li>
            </menu>
        </div>
        </>
    )
}