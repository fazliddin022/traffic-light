let elRed = document.querySelector(".red");
let elYellow = document.querySelector(".yellow");
let elGreen = document.querySelector(".green");

function resetLights() {
  elRed.className = "w-[80px] h-[80px] bg-gray-600 rounded-full mx-auto mb-4";
  elYellow.className = "w-[80px] h-[80px] bg-gray-600 rounded-full mx-auto mb-4";
  elGreen.className = "w-[80px] h-[80px] bg-gray-600 rounded-full mx-auto";
}

function trafficLight() {

  setTimeout(() => {
    resetLights();
    elRed.classList.add("bg-red-500", "shadow-[0_0_25px_red]");
  }, 1000);

  setTimeout(() => {
    resetLights();
    elYellow.classList.add("bg-yellow-400", "shadow-[0_0_25px_yellow]");
  }, 4000);

  setTimeout(() => {
    resetLights();
    elGreen.classList.add("bg-green-500", "shadow-[0_0_25px_green]");
  }, 8000);

  // repeat
  setTimeout(trafficLight, 12000);
}

trafficLight();
