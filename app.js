let logDiv = document.getElementById('log');
let currentStart = null;

document.getElementById('start').onclick = () => {
  currentStart = new Date();
  logDiv.innerHTML += "<p>Début : " + currentStart.toLocaleTimeString() + "</p>";
};

document.getElementById('stop').onclick = () => {
  if (!currentStart) return;
  let end = new Date();
  logDiv.innerHTML += "<p>Fin : " + end.toLocaleTimeString() + "</p>";
  currentStart = null;
};
