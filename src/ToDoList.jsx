import { useState } from "react"

function ToDoList(){
    const [tasks,  setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event){
        // shows the text as i write
        setNewTask(event.target.value)

    }

    function addTask(){
        if(newTask.trim() != ""){
            setTasks(t => [...t, newTask]);
            setNewTask("");
    }
    }

    function deleteTask(index){
        const updatedTasks = tasks.filter((_, i) => {
            return i !== index;
        });
        setTasks(updatedTasks);
    }

    function moveTaskUp(index){
        if (index > 0 ){
        const updatedTasks = [...tasks];
        [updatedTasks[index],updatedTasks[index - 1]] =[updatedTasks[index - 1],updatedTasks[index]];
        setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index){
        if (index < tasks.length - 1){
        const updatedTasks = [...tasks];
        [updatedTasks[index],updatedTasks[index + 1]] =[updatedTasks[index +  1],updatedTasks[index]]
        setTasks(updatedTasks);
    }
    }
    function clearAll(){
        if (tasks.length > 0){
            const updatedTasks = [];
            setTasks(updatedTasks);
        }
    }
    return(
        <div
        className="to-do-list"
        >
            <h1> To Do List</h1>
            
            <div>
                <input
                    type="text"
                    placeholder="Enter a Task..."
                    value={newTask}
                    onChange= {handleInputChange}
                />

                <button
                    className= "add-button"
                    onClick={addTask}
                >
                    ADD
                </button>
            </div>

            <ol>
                {tasks.map((task,index) => 
                <li 
                    key= {index}
                > 
                    <span className= "text">{task}</span>
                    <button 
                        className= "Delete-Button"
                        onClick={()=> deleteTask(index)}> 
                        🗑️
                    </button>
                    <button 
                        className="up-button"
                        onClick= {() => moveTaskUp(index)}
                    >
                        ⬆️
                    </button>
                     <button 
                        className="down-button"
                        onClick= {() => moveTaskDown(index)}
                    >
                        ⬇️
                    </button>
                    </li>
                )}
            </ol>
             <button
                    className= "clear-button"
                    onClick= {() => clearAll()}
                    >
                        🚫
                </button>

        </div>
    );
}
export default ToDoList