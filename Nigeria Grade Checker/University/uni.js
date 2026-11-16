function show() {
    let score = document.getElementById("score").value
    let displayArea = document.getElementById("display")

    if (score === "") {
        displayArea.textContent = "Input should not be empty"
    } else if (score < 0 || score > 5) {
        displayArea.textContent = "Invalid CGPA"
    } else if (score <= 5 && score >= 4.5) {
        displayArea.textContent = 'First Class'
    }else if (score >=3.5 && score < 4.5) {
        displayArea.textContent = 'Second Class Upper'
    }else if (score >=2.4 && score < 3.5) {
        displayArea.textContent = 'Second Class Lower'
    }else if (score >=1.5 && score < 2.4) {
        displayArea.textContent = 'Third Class'
    }else if (score >=1 && score < 1.5) {
        displayArea.textContent = 'Pass'
    }else if (score  < 1) {
        displayArea.textContent = 'Fail'
    }
}
