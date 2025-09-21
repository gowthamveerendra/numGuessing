let random = Math.floor(Math.random() * 100);
let input = document.getElementById("input");
let result = document.getElementById("result");
let chances = document.getElementById("chances");
let count = 0;
function guess() {
  if (input.value == random) {
    result.textContent = "You guessed it correct";
    result.style.color = "green";
    chances.textContent = "you took " + count + "chances";
    chances.style.color = "white";
  } else if (input.value < random) {
    result.textContent = "wrong actuall number is higher than this";
    result.style.color = "yellow";
    count++;
  } else {
    result.textContent = "wrong actuall number is lower than this number";
    result.style.color = "yellow";
    count++;
  }
}
