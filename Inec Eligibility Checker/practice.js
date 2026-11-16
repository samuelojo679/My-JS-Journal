function check() {
    let birthdate = document.getElementById("birthdate").value

    let dob = new Date(birthdate)
    let birthYear = dob.getFullYear()
    let birthMonth = dob.getMonth()
    let birthDay = dob.getDate()

    let today = new Date()
    let currentyear = today.getFullYear()
    let currentmonth = today.getMonth()
    let currentday = today.getDate()

    let age = currentyear - birthYear

    if (birthdate == '') {
        alert('input should not be empty')
    }

    if (birthMonth > currentmonth ||
        (currentmonth === birthMonth && birthDay > currentday)
    ) {
        age--
    }

    let displayArea = document.getElementById("result")
    if (age >= 18) {
        displayArea.textContent = "You are eligible to vote"
    } else {
        displayArea.textContent = "You are not eligible to vote"
    }

let eighteenthBirthday = new Date(
    birthYear + 18,
    birthMonth,
    birthDay
)
let remainingYears = eighteenthBirthday.getFullYear() - currentyear

let remainingMonths = eighteenthBirthday.getMonth() - currentmonth

let remainingDays = eighteenthBirthday.getDate() - currentday

if (remainingDays < 0) {
    remainingMonths--

    let daysInPreviousMonth = new Date(
        eighteenthBirthday.getFullYear(),
        eighteenthBirthday.getMonth(),
        0
    ).getDate()

    remainingDays += daysInPreviousMonth
}
if (remainingMonths < 0) {
    remainingYears--
    remainingMonths += 12
}

if (age < 18) {
    displayArea.textContent =
        `Not eligible. You will be eligible in ${remainingYears}yrs, ${remainingMonths}months, ${remainingDays}days.`
}

}
