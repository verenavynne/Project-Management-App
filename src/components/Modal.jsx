import { useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

export default function Modal({children, buttonCaption, ref}){
    const dialog = useRef()

    useImperativeHandle(ref, () => {
        return {
            open() {
                dialog.current.showModal()
            }
        }
    })
    return createPortal(
        <dialog ref={dialog} className="m-auto rounded-2xl">
            {children}
            <form method="dialog" className="flex items-center justify-end mb-5 mx-5">
                <button className="bg-wicked-green rounded-md py-2 px-3 text-stone-50 hover:bg-wicked-green-light cursor-pointer">{buttonCaption}</button>
            </form>
        </dialog>,
        document.getElementById("modal")
    )

}