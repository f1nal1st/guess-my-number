'use strict';

let scoreNumber = 30
const score = document.querySelector('.score')
const highScore = document.querySelector('.highscore')
let secretNumber = Math.floor(Math.random() * 100)
const userInput = document.querySelector('.guess')
const message = document.querySelector('.message')
const buttonCheck = document.querySelector('.check')
const body = document.querySelector('body')
const buttonAgain = document.querySelector('.again')
let userTries = []
let highScoreNumber = userTries.sort((a, b) => b - a)

function main () {
    if (userInput.value <= 0) {
        message.textContent = 'The wrong format'
    } else if (Number(userInput.value) === secretNumber) {
        message.textContent = 'You won!'
        body.style.backgroundColor = 'yellow'
        document.querySelector('.number').style.width = '30rem'
        scoreNumber--
        score.textContent = scoreNumber
        userTries.push(30 - scoreNumber)
        highScore.textContent = highScoreNumber[0]
        document.querySelector('.number').textContent = secretNumber
        buttonCheck.disabled = true
    }else if (scoreNumber === 1) {
        message.textContent = 'You lost!'
        body.style.backgroundColor = 'red'
        document.querySelector('.number').textContent = '=('
        score.textContent = 0
    } else if (userInput.value > secretNumber) {
        message.textContent = 'Number is too high!'
        scoreNumber--
        score.textContent = scoreNumber
    } else if (userInput.value < secretNumber) {
        message.textContent = 'Number is too low!'
        scoreNumber--
        score.textContent = scoreNumber
    }
    console.log(userTries)
}

function reset () {
    scoreNumber = 30
    score.textContent = 30
    userInput.value = ''
    message.textContent = 'Start guessing...'
    buttonCheck.disabled = false
    document.querySelector('.number').textContent = '?'
    body.style.backgroundColor = '#222'
    document.querySelector('.number').style.width = '15rem'
    secretNumber = Math.floor(Math.random() * 100)
}

buttonAgain.addEventListener('click', reset)
buttonCheck.addEventListener('click', main)