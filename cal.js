function calculatate(){
    const num1 = parseFloat(document.getelementbyid("num1").value);
    const num2 = parseFloat(document.getelementbyid("num2").value);
    const operator = document.getelementbyid("operator").value;
    const out = document.getelementbyid("result");

    if (Number.isNaN(num1) || Number.isNaN(num2)){
        out.textcontent = "please enter both number.";
        return;
    }
    let result;
    switch(operator){
        case "+":result =num1 + num2; break;
         case "-":result =num1 - num2; break;
          case "*":result =num1 * num2; break;
         case "/":
            result = (num2===0) ? "Error: division by zero" : num1/num2;
            break;
            default:result = "Invalid operator";

    }
    out.textcontent = result;
}

