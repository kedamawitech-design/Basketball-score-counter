
let homeScore = document.getElementById("home-score")
let guestScore = document.getElementById("guest-score")
console.log(homeScore);


let homeCount = 0
let guestCount = 0

homeScore.textContent = homeCount
guestScore.textContent = guestCount

function incrementhBy1(){
    homeCount += 1
    homeScore.textContent = homeCount
}
function incrementhBy2(){
    homeCount += 2
    homeScore.textContent = homeCount
}
function incrementhBy3(){
    homeCount += 3
    homeScore.textContent = homeCount
}

function incrementgBy1(){
    guestCount += 1
    guestScore.textContent = guestCount
}
function incrementgBy2(){
    guestCount += 2
    guestScore.textContent = guestCount
}
function incrementgBy3(){
    guestCount += 3
    guestScore.textContent = guestCount
}
function reset(){
    homeCount = 0
    guestCount = 0
    homeScore.textContent = homeCount
    guestScore.textContent = guestCount
}

