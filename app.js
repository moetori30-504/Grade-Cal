function gradeCalc() {
    let name = document.getElementById("name").value;
    let grade1 = parseFloat(document.getElementById("grade1").value); 
    let grade2 = parseFloat(document.getElementById("grade2").value) ;
    let grade3 = parseFloat(document.getElementById("grade3").value); 
    let total = (grade1 + grade2 + grade3) / 3;
    let result = document.getElementById("result");
  
    if (total >= 70) {
        result.textContent = `Hello ${name}, Congratulations! You have passed.`;
    } else if (total <= 40) {
        result.textContent = `Hello ${name}, Unfortunately you have failed. Better luck next time!`;
    } else {
        result.textContent = `Hello ${name}, Your average is ${total.toFixed(2)}.`;
    }
}