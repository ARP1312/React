import ToDolast from "./components/ToDolast";
import style2 from './ToDoAllitems.module.css';
import { useContext } from "react";
import { TodoItemsContext  } from "./store/Todo-items-store";


const ToDoAllitems = () => {

   const  {todoItems, deleteItem } = useContext(TodoItemsContext);

return (

<>
  <div className = {style2.itemContainer}>

    {todoItems.map((thing) => (
        <ToDolast key={thing.name} todoDate = {thing.dueDate} todoName = {thing.name} onDeleteClick = {deleteItem}> </ToDolast>
    ))}
   
  </div>
</>

);

}

export default ToDoAllitems;