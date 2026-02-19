const nav = document.querySelector("nav"); 
const btn = document.querySelector(".fixed"); 
const body = document.querySelector("body"); 
const main = document.querySelector(".main-container"); 
const sections = document.querySelectorAll(".reveal"); 
const title = document.querySelector(".explanation>h2"); 

let backgroundClr = [ // js에서 리니어그래디언트 색을 이용하기 위해선 이런식으로 관리를 많이 한다. 
    "linear-gradient(to right, #2a2a2e, #3d3d42)",
    "linear-gradient(100deg,#0f2027, #203a43, #2c5364)"
]; 
let idx = 0; 


window.addEventListener("scroll", ()=>{ // scroll 이벤트는 스크롤이 되는 요소에만 적용가능하다. 
    if(window.scrollY > 50){ // 50px 이상 스크롤하면 
        nav.style.transform = "scale(0.5)";
        nav.style.backgroundColor = "rgba(0,0,0,0.7)"; 
        nav.style.color = "white";  
    }

    else{
        nav.style.transform = "scale(1)"; 
        nav.style.backgroundColor = "transparent"; 
        nav.style.color = "black"; 
    }

    if(window.scrollY > 300){
        main.style.transform = 'translateX(-100%)'; 
    }

    else{
        main.style.transform = 'translateX(0)'; 
    }

    sections.forEach(section => {
        const rect = section.getBoundingClientRect(); 
        const content = section.querySelector(".contents"); 

        if(rect.top < window.innerHeight * 0.8 && rect.bottom > 0){
            content.classList.add("active"); 
            content.classList.remove("exit-right"); 
        }

        else{
            content.classList.remove("active"); 
            content.classList.add("exit-right"); 
        }
    }); 

    const titleRect = title.getBoundingClientRect(); 
    if(titleRect.top < window.innerHeight*0.8 && titleRect.bottom > 0){
        title.classList.add("active"); 
        title.classList.remove("fade-out"); 
    }

    else{
        title.classList.remove("active"); 
        title.classList.add("fade-out"); 
    }
}); 




btn.addEventListener("click", () => { 
    body.style.background= backgroundClr[idx]; 
    idx = (idx+1) % backgroundClr.length;
}); 


/*
배운점 

1. getBoundingClientRect() 요소의 위치를 화면 기준으로 반환해주는 함수 
속성 =  top, bottom 

화면상에 들어왔는지 확인하는 방법 -> rect.top < window.innerHeight*0.8 && rect.bottom > 0; 

*/