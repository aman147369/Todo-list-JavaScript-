//todo list 
let todo=[];

let req=prompt("Enter your choice: ")


while(true)
{
    if(req=="quit"){
        console.log("Request entered: ",req)
        console.log("Quitting app");
        break;
    }

    if(req=="list"){
        console.log("Request entered: ",req)
        console.log("---------------")
        // for(task of todo){
        //     console.log(task)
        // }
        for(let i=0;i<todo.length;i++){
            console.log(`i:${i} ${todo[i]} `)
        }
        console.log("---------------")
        req=prompt("Enter your choice: ")

    }else if(req=="add"){
        console.log("Request entered: ",req)
        task=prompt("Enter your add choice: ")
        todo.push(task);
        console.log("task added")
        req=prompt("Enter your choice: ")

    }else if(req=="delete"){
        console.log("Request entered: ",req)
        task=prompt("Enter you delete choice")
        let element=todo.indexOf(task);
        todo.splice(element,1);
        console.log("task deleted")
        req=prompt("Enter your choice: ")
    }else if(req!="add" || req!="delete" || req!="list" || req!="quit"){
        alert("Enter valid options");
        req=prompt("Enter your choice: ")
    }

}


