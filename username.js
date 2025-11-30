let btn =document.querySelector("button");
// let name1=document.getElementById(".input1").value;
// let name2=document.getElementById(".input2").value;

function renderpage(){
    let name1=document.getElementById("input1");
let name2=document.getElementById("input2");
    if(name1.value!="" && name2.value!=""){
         window.location.replace('index.html');
         localStorage.setItem('first-name',name1.value);
         localStorage.setItem('second-name',name2.value);
        
    }
    else{
        // let warn=document.getElementById('warning');
        warn.style.display="contents";
    }
}



