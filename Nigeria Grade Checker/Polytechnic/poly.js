function show() {
    let score = document.getElementById("score").value
    let displayArea = document.getElementById("display")

    if (score === "") {
        displayArea.textContent = "Input should not be empty"
    } else if (score < 0 || score > 4) {
        displayArea.textContent = "Invalid CGPA"
    } else if (score <= 4 && score >= 3.5) {
        displayArea.textContent = 'Distinction'
    }else if (score >=3 && score < 3.5) {
        displayArea.textContent = 'Upper Credit'
    }else if (score >=2.5 && score < 3) {
        displayArea.textContent = 'Lower Credit'
    }else if (score >=2 && score < 2.5) {
        displayArea.textContent = 'Pass'
    }else if (score < 2) {
        displayArea.textContent = 'Fail'
    }
}
