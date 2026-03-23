import AddToDo from "./components/AddToDo";
import AppName from "./components/AppName";
import "./App.css";
import ToDoItems from "./ToDoItems";
import { useState } from "react";
import WelcomeMessage from "./components/WelcomeMessage";
import { TodoItemsContext } from "./store/Todo-items-store";




function App() {






  const [todoItems, setTodoItems] = useState([]);

  const addNewItem = (itemName, itemDueDate) => {
    console.log(`New Item added: ${itemName} Date:${itemDueDate}`);
    const newTodoItems = [...todoItems, { name: itemName, dueDate: itemDueDate }]
    setTodoItems(newTodoItems); 
  }



  const deleteItem = (toDoItemName) => {
   
        const newTodoItems = todoItems.filter((thing) => thing.name !== toDoItemName);

        setTodoItems(newTodoItems);
     
  }




  return (
  
  <TodoItemsContext.Provider value={{
   
     todoItems,
     addNewItem,
     deleteItem,
  }}> 


  <center className='todo-container'>

    <AppName></AppName>
    <AddToDo></AddToDo>
    <WelcomeMessage></WelcomeMessage>
    <ToDoItems> </ToDoItems>

  </center>

  </TodoItemsContext.Provider>

)
}





export default App;