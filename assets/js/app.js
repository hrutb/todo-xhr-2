let base_url ='https://jsonplaceholder.typicode.com' ;
let todo_url = `${base_url}/todos`; 



const todoForm = document.getElementById('todoForm');
const todoContainer = document.getElementById('todoContainer');
const completedControl = document.getElementById('completed');
const titleControl= document.getElementById('title');
const spinner=  document.getElementById('spinner');
const addTodo =document.getElementById('addTodo');
const updateTodo =document.getElementById('updateTodo');


function snackarbar(msg,icon){
         swal.fire({ 
             title:msg , 
             icon:icon, 
             timer:3000
         })
}



let todoArr= [] ;






function fetchProduct(){ 
    spinner.classList.remove('d-none');  
    let xml = new XMLHttpRequest() ; 
       xml.open('GET', todo_url);
       xml.setRequestHeader('content-type', 'application/type'); 
       xml.setRequestHeader('Autho', 'Get token from'); 
       xml.send(null);

       xml.onload =function(){  
          if(xml.status>=200 && xml.status<=299){ 
            todoArr= JSON.parse(xml.response); 
            createTodo(todoArr); 
    spinner.classList.add('d-none');  
             
          }else{ 
             spinner.classList.add('d-none');  
            snackarbar('Failed to call api...!!','error');
          
            }
       }
} 
fetchProduct();


function createTodo(arr){
       let res  = '  '; 

       arr.forEach(ele=>{  
          res += `<div class="col-md-6 mb-4" id=${ele.id}>  
                    <div class="card">
                        <div class="card-header">
                        </div>
                    <div class="card-body">
                    <h3>Title:<span>${ele.title}</span></h3>
                    <h4>Status:<span class="badge ${ele.completed ? "badge-success" :"badge-danger"}">${ele.completed ? "Completed":"Pending"}</span></h4>
                   </div>
                   <div class="card-footer d-flex justify-content-between ">
                    <button onclick='onEdit(this)' class="btn btn-inline-block btn-outline-primary">Edit</button>
                    <button onclick='onRemove(this)' class="btn btn-inline-block btn-outline-danger">Delete</button>
                   </div>
                  </div>
               </div>`
       })
      
       todoContainer.innerHTML= res ;
} 

function onSubmit(eve){
     eve.preventDefault();

 let newObj ={  
          title:titleControl.value , 
          completed: completedControl.value === "Yes"
     }
    spinner.classList.remove('d-none')
     let xhr = new XMLHttpRequest() ; 
         xhr.open('POST', todo_url);
         
        //  xhr.setRequestHeader('content-type', 'application/type'); 
        //  xhr.setRequestHeader('Autho', 'Get token from');
         
         xhr.send(JSON.stringify(newObj));
       
         xhr.onload = function(){ 
          
         if(xhr.status>=200 && xhr.status<=299){ 
                
            let res = JSON.parse(xhr.response);

            let div= document.createElement('div');
                div.className = 'col-md-6 mb-4';
                div.id= res.id; 
                div.innerHTML =` <div class="card">
                                        <div class="card-header">
                                        </div>
                                    <div class="card-body">
                                    <h3>Title:<span>${newObj.title}</span></h3>
                                    <h4>Status:<span class="badge ${newObj.completed ? "badge-success" :"badge-danger"}" >${newObj.completed ? "Completed":"Pending"}</span></h4>
                                    </div>
                                    <div class="card-footer d-flex justify-content-between ">
                                        <button onclick='onEdit(this)' class="btn btn-inline-block btn-outline-primary">Edit</button>
                                        <button onclick='onRemove(this)' class="btn btn-inline-block btn-outline-danger">Delete</button>
                                    </div>
                                    </div>`
                                    
            todoContainer.prepend(div);
             todoForm.reset();
            spinner.classList.add('d-none') ;
            snackarbar('Todo added successfully', 'success') ;
              
          }else{ 
               spinner.classList.add('d-none')

             snackarbar('Failed to add todo', 'error')
          }
       }

}


function onRemove(ele){ 
                 let removeId=ele.closest('.col-md-6').id;
                
                 let removeUrl = `${base_url}/todos/${removeId}`; 


                Swal.fire({
                    title: "Are you sure?",
                    text: "You won't be able to revert this!",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#3085d6",
                    cancelButtonColor: "#d33",
                    confirmButtonText: "Yes, delete it!"
                    }).then((result) => {
                    if (result.isConfirmed) {
                        
                        let xhr  =new XMLHttpRequest(); 
                         xhr.open('DELETE', removeUrl);
                         xhr.setRequestHeader('content-type', 'application/type')
                         xhr.setRequestHeader('Autho', 'Get token from')

                         xhr.send(null);
        
                         xhr.onload= function(){ 
                             if(xhr.status>=200 && xhr.status<=299){ 
                                ele.closest('.col-md-6').remove(); 
                                snackarbar('todo deleted successfully...!','success');     
                             }
        
                          }
                    }
                });
}


function onEdit(ele){ 
      let editId= ele.closest('.col-md-6').id;
          localStorage.setItem('EditId', editId);

     let editUrl = `${base_url}/todos/${editId}`;
      spinner.classList.remove('d-none');
    
      let xhr= new XMLHttpRequest(); 
          xhr.open('GET', editUrl);
        
          xhr.setRequestHeader('content-type', 'application/type')
          xhr.setRequestHeader('Autho', 'Get token from')

       
         xhr.send(null);
        
         xhr.onload=function(){ 
      
        if(xhr.status>=200 && xhr.status<=299){
        
            let editObj = JSON.parse(xhr.response);
              titleControl.value = editObj.title ; 
              completedControl.value = editObj.completed ? "Yes" : "No" ; 

              addTodo.classList.add('d-none');
              updateTodo.classList.remove('d-none');
              spinner.classList.add('d-none');
            }else{ 
               spinner.classList.add('d-none');
               snackarbar('Failed to edit todo', 'error')
            }
              
         }


}



function onUpdate(){ 
        let updateId= localStorage.getItem('EditId');
        let updateUrl = `${base_url}/todos/${updateId}` ;
        let updateObj = { 
                 title:titleControl.value , 
                 completed:completedControl.value
          }
           spinner.classList.remove('d-none');
         let xhr = new XMLHttpRequest(); 
             xhr.open('PATCH', updateUrl); 
             xhr.send(JSON.stringify(updateObj)); 
             
             xhr.onload = function(){
                 if(xhr.status>=200 && xhr.status<=299){ 
                     let div = document.getElementById(updateId);
                        div.innerHTML= ` <div class="card">
                                            <div class="card-header">
                                            </div>
                                          <div class="card-body">
                                             <h3>Title:<span>${updateObj.title}</span></h3>
                                             <h4>Status:<span class="badge ${updateObj.completed ? "badge-success" :"badge-danger"}" >${updateObj.completed ? "Completed":"Pending"}</span></h4>
                                           </div>
                                         <div class="card-footer d-flex justify-content-between ">
                                            <button onclick='onEdit(this)' class="btn btn-inline-block btn-outline-primary">Edit</button>
                                            <button onclick='onRemove(this)' class="btn btn-inline-block btn-outline-danger">Delete</button>
                                          </div>
                                         </div>` 

                        addTodo.classList.remove('d-none');
                        updateTodo.classList.add('d-none');

                        todoForm.reset();
                    
                        spinner.classList.add('d-none');              
                        snackarbar('todo updated successfully...!','success');     
                             
                  }else{ 
                    spinner.classList.add('d-none');
                    snackarbar('Failed to update todo..!','error')
                 }
             }
}



function keyHandler(eve){ 
    if(eve.key=== "Enter"){
       eve.preventDefault() ; 
        onUpdate();   
    }     
}



todoForm.addEventListener('submit' , onSubmit);

updateTodo.addEventListener('click', onUpdate);

todoForm.addEventListener('keydown' , keyHandler);
