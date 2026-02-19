const toggle = document.querySelector(".toggle-switch");
const circle = document.querySelector(".circle"); 


toggle.addEventListener("click", ()=> {
    toggle.classList.toggle("active"); 
    circle.classList.toggle("active"); 
});


/*
배운점 

1. classList.togge("active") => 해당 요소에 active 클래스가 있으면 제거하고 , 없으면 추가한다.  
*/