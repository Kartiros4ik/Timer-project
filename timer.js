const numbers = document.querySelector('.numbers')
const starter = document.querySelector('.start')
const timer = document.querySelector('.timer')
const reset = document.querySelector('.reset')
const finishTxt = document.querySelector('.end')

let intervalId = null

function format(seconds){
  const minutes = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${String(minutes).padStart(2,'0')}:${String(secs).padStart(2,'0')}`
}

function stopTimer(){
  clearInterval(intervalId)
  intervalId = null;
  numbers.value = ''
  timer.innerHTML = '00:00'
  
}


function startTimer(){
  let count = parseInt(numbers.value, 10)

  if(isNaN(count) || count <= 0){
    finishTxt.innerHTML = 'Write a number which more than zero!'
    setTimeout(() => {finishTxt.innerHTML = ''}, 3000)
    return;
  }

  numbers.value = ''
  if(intervalId === null){
    intervalId = setInterval(() => {
    timer.innerHTML = format(count)
    count--;
    if(count < 0){
      stopTimer();
      finishTxt.innerHTML = 'Done'
      setTimeout(() => {finishTxt.innerHTML = ''}, 3000)
    }
  }, 1000)
  }
  
}
starter.addEventListener('click', () => {
  startTimer()
})
reset.addEventListener('click', () => {
  stopTimer()})


