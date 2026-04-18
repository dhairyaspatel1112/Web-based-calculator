function myAppend(x) {
  document.getElementById("answerarea").innerText += x;
}

function clearAnswer() {
  document.getElementById("answerarea").innerText = "";
}

function calculate() {
  try {
    let x = document.getElementById("answerarea").innerText;
    let result = eval(x);
    document.getElementById("answerarea").innerText = result;
  } catch (error) {
    document.getElementById("answerarea").innerText = "Error";
  }
}