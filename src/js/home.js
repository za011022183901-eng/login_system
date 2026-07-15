







let demo = document.getElementById("demo")

let lougOut =document.getElementById("lougOut")

if(localStorage.getItem("userName") != null ){
    demo.innerHTML=`welcome  ${  localStorage.getItem("userName")}`
}



function log(){
    window.location.href="indax.html"
    localStorage.removeItem("userName")
}

lougOut.addEventListener( "click" , log )