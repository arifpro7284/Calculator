
let btn =document.getElementById("btn");
btn.addEventListener("click",function(){
    let prastNumber =Number(document.getElementById("prastNumber").value);
    let sendNumber =Number(document.getElementById("sendNumber").value);
     let operator=document.getElementById("operator").value;

     let result;
switch (operator){
    case "+":
        result=prastNumber+sendNumber;
        break;
        case "-":
            result=prastNumber-sendNumber;
            break;
            case "*" :
                result=prastNumber*sendNumber;
                break;
                case "/":
                    result=prastNumber/sendNumber;
                    break;
                    default :
                    result="NaN";


}

document.getElementById("result").innerText= ""+result;

})

















