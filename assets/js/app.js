			
const cl = console.log;
const todoForm = document.getElementById('todoForm');
const todoList = document.getElementById('todoList');

const todoItemControl = document.getElementById('todoItem');
const addTodoBtn = document.getElementById('addTodoBtn');
const updateTodoBtn = document.getElementById('updateTodoBtn');

let todoArr = [];

const uuid = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
};

const createLists = (arr) => {
    let result = '';
    arr.forEach(todo => {
        // result += `<li class="list-group-item">${todo.todoItem}</li>`

        result += `<li class="list-group-item d-flex justify-content-between" id="${todo.todoId}">
                                <strong>${todo.todoItem} </strong>
                                <div>

                                    <i class="fas fa-edit text-success" onclick="onEdit(this)"></i>
                                    <i class="fas fa-trash text-danger" onclick="onRemove(this)"></i>
                                </div>
                            </li>`
    })

    todoList.innerHTML = result;
}

createLists(todoArr);

let EDIT_ID;
const onEdit = (ele) => {
    cl(ele.closest('li').id);
    EDIT_ID = ele.closest('li').id;
    cl(EDIT_ID)

    let EDIT_OBJ = todoArr.find(todo => {
        return todo.todoId === EDIT_ID
    })

    cl(EDIT_OBJ);

    todoItemControl.value = EDIT_OBJ.todoItem;

    // show update button and hide add button ;

    updateTodoBtn.classList.remove('d-none');
    addTodoBtn.classList.add('d-none');
}

const onRemove = (ele) => {

    let getConfirm = confirm(`Are you sure, you want to remove this TodoItem?`);
    cl(getConfirm);

    if (getConfirm === true) {
        // db will ask what is the id of Object? 

        // id = 1234
        let REMOVE_ID = ele.closest('li').id;
        cl(REMOVE_ID);

        // object will be removed from db

        // by using ID we will get the index of Object
        let getIndex = todoArr.findIndex(todo => {
            return todo.todoId === REMOVE_ID
        });
        cl(getIndex);

        // by using splice method we will remove that object from Array
        todoArr.splice(getIndex, 1);

        // we will remove li from UI;
        ele.closest('li').remove();
    }

}


const onSubmit = (eve) => {
    eve.preventDefault();

    if (todoItemControl.value.trim() === "") {
        alert("Please enter a Todo Item!");
        return;
    }


    cl(`event is submited ....... `)

    // 1 . object create 
    let todoObj = {
        todoItem: todoItemControl.value,
        todoId: uuid()   /// unique id 
    }
    cl(todoObj);
    todoForm.reset();

    // store in db
    todoArr.push(todoObj);
    cl(todoArr);

    // show on UI

    createLists(todoArr) // templating

	

}

onTodoUpdate = () => {

    if (todoItemControl.value.trim() === "") {
        alert("Todo Item cannot be empty!");
        return;
    }

    //ID
    let UPDATED_ID = EDIT_ID

    // updated obj

    let UPDATED_OBJ = {
        todoItem: todoItemControl.value,
        todoId: UPDATED_ID
    }
    cl(UPDATED_OBJ);

    todoForm.reset();
    // we have to update/replace the updated obj in array / db 

    let getIndex = todoArr.findIndex(todo => {
        return todo.todoId === UPDATED_ID
    })
    cl(getIndex);

    todoArr[getIndex] = UPDATED_OBJ;

    let li = document.getElementById(UPDATED_ID);
    cl(li);
    cl(li.firstElementChild); // strong

    li.firstElementChild.textContent = UPDATED_OBJ.todoItem;
    updateTodoBtn.classList.add('d-none');
    addTodoBtn.classList.remove('d-none');
}



todoForm.addEventListener("submit", onSubmit);
updateTodoBtn.addEventListener("click", onTodoUpdate);

// bind submit event on form

// prevent Default beheviour of submit event;
// data for object will be given from formControl

// we will create object
// but the value of key is taken from formControl 