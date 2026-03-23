import { useContext } from "react";
import { MdDelete } from "react-icons/md";
import { TodoItemsContext } from "../store/Todo-items-store";

function ToDolast({ todoName, todoDate, onDeleteClick }) {


    const {deleteItem} = useContext(TodoItemsContext);
    return (

        <div className="container">


            <div className="row my-row">

                <div className="col-6">
                    {todoName}
                </div>

                <div className="col-4">
                    {todoDate}
                </div>

                <div className="col-2">
                    <button type="button" className="btn btn-danger my-button" 
                      
                        onClick={() => deleteItem(todoName)}
                     
                    ><MdDelete /></button>
                </div>

            </div>

        </div>
    );

     
};


export default ToDolast;