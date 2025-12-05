//script.js
function cal(){
       let number=document.getElementById("number").value;
      let num=document.getElementById("num").value;
    let per = (number/100)*num;
         document.getElementById("n1").innerHTML = `${per}`;
     }
     function percent(){
    let ps=document.getElementById("ps").value;
      let ps2=document.getElementById("ps2").value;
      let percentage=(ps*100)/ps2+"%";
      document.getElementById("p1").innerHTML=`${percentage}`;
     }
     /*
     function darkMode() {
      document.body.classList.toggle("dark-mode");
    }
         function whiteMode() {
      document.body.classList.remove("dark-mode");
    }
    */