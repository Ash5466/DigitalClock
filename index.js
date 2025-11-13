const timeText = document.getElementById('timeText');

function formatTime(date){
  return date.toLocaleTimeString(); 
}

function updateClockSmooth(){
  timeText.classList.add('fade-out');
  setTimeout(() => {
    const now = new Date();
    timeText.textContent = formatTime(now);

    // ensure fade-out class removed, add fade-in for gentle entrance
    timeText.classList.remove('fade-out');
    timeText.classList.add('fade-in');

    // remove fade-in class after animation so next cycle can re-add it
    setTimeout(()=> timeText.classList.remove('fade-in'), 350);
  }, 160); // 160ms matches roughly half the CSS animation for overlap feel
}

function updateDate() {
  let now = new Date();

  // Example: Wednesday, 13 November 2025
  let options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };

  document.getElementById('date').textContent = now.toLocaleDateString(undefined, options);
}

updateDate();

timeText.textContent = formatTime(new Date());

setTimeout(updateClockSmooth, 200);

setInterval(updateClockSmooth, 1000);

setInterval(updateDate, 60000);