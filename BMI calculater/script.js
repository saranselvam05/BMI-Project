function calculate(){
    let weight = prompt("Enter your weight:-");
    let height = prompt("Enter your height:-");

    let weightvalue = parseFloat(weight);
    let heightvalue = parseFloat(height);

    let correctheight = heightvalue/100;

    let bmi = weightvalue / (correctheight*correctheight);

    var total=document.getElementById("result");
   
    total.innerHTML=`Your BMI value is: ${bmi.toFixed(1)}`;
    
    var res=document.getElementById("res");

    if(bmi<18.9){
        res.innerHTML='Under Weight';
        res.style.color="red"
    }
    else if(bmi>18.9 && bmi<24.9){
        res.innerHTML='Normal Weight';
        res.style.color="green"
    }
    else{
        res.innerHTML='Over Weight';
        res.style.color="yellow "
    }

    



    
}