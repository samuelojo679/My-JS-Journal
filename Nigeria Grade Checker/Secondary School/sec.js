function show() {
    let score = document.getElementById("score").value
    let displayArea = document.getElementById("display")

    if (score === ''){
        displayArea.textContent = "Input should not be empty"
    }else if (score > 100 ||score <0){
        displayArea.textContent = "Invalid Score"
    }

    if (score <=100 && score >=75){
        displayArea.textContent = "A1 Excellent"
    }
    else if (score < 75 && score >=70){
        displayArea.textContent = "B2 - Very Good"
    }else if (score < 70 && score >=65){
        displayArea.textContent = "B3 - Good"
    }else if (score < 65 && score >=60){
        displayArea.textContent = "C4 - Credit"
    }else if (score < 60 && score >=55){
        displayArea.textContent = "C5 - Credit"
    }else if (score < 55 && score >=50){
        displayArea.textContent = "C6 - Credit"
    }else if (score < 50 && score >=45){
        displayArea.textContent = "D7 - Pass"
    }else if (score < 45 && score >=40){
        displayArea.textContent = "E8 - Pass"
    }else if (score <= 39 && score >=0){
        displayArea.textContent = "F9 - Fail"
    }
        
}