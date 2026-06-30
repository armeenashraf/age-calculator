let inputDate = document.getElementById('dateOfBirth');
let calculator = document.getElementById('calculator');
let result = document.getElementById('result');

function calculateAge(){
    let dateValue = inputDate.value;
    if(dateValue === ""){
        alert('Please enter your birthdate');
    }
    else{
        let age = getCorrectAge(dateValue);
       result.innerText = `Your age is ${age} ${age > 1 ? "years" : "year"} old`;
    }
}

function getCorrectAge(dateValue){
    let date = new Date();
    let dateResult = new Date(dateValue);
    let year = date.getFullYear() - dateResult.getFullYear();
    let month = date.getMonth() - dateResult.getMonth();
    
    if(month ===  0 || (month === 0 && date.getDate() < dateResult.getDate())){
        year--;
    }
    return year;
}
calculator.addEventListener('click' , calculateAge);