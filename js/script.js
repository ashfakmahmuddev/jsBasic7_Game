// All Parts Div
let partOne = document.getElementById("partOne");
let partTwo = document.getElementById("partTwo");
let partThree = document.getElementById("partThree");
let partFour = document.getElementById("partFour");
let partFive = document.getElementById("partFive");
let partSix = document.getElementById("partSix");

// All Parts Buttons
let partOneBtn = document.getElementById("partOneBtn");
let partTwoBtn = document.getElementById("partTwoBtn");
let partThreeBtn = document.getElementById("partThreeBtn");
let partFourBtn = document.getElementById("partFourBtn");
let partFiveBtn = document.getElementById("partFiveBtn");
let partSixBtn = document.getElementById("partSixBtn");

// All Parts Input
let partTwoInput = document.getElementById("partTwoInput");
let partThreeInput = document.getElementById("partThreeInput");
let partFourInput = document.getElementById("partFourInput");
let partFiveInput = document.getElementById("partFiveInput");

// ************************************
let playerOneNameError = document.getElementById("playerOneNameError");


// ************************************
partOneBtn.addEventListener("click", () => {
  partOne.setAttribute("hidden", true);
  partTwo.removeAttribute("hidden");
});


// ************************************
partTwoBtn.addEventListener("click", () => {
  let partTwoInputValue = partTwoInput.value;
  if (partTwoInputValue === "") {
    playerOneNameError.removeAttribute("hidden")
  } 
  else {
    playerOneNameError.setAttribute("hidden", true);
    partTwo.setAttribute("hidden", true);
    partThree.removeAttribute("hidden");
    partThreeHeading.innerHTML = partTwoInput.value;
  }
});


// ************************************
partThreeBtn.addEventListener("click", () => {
  let partThreeInputValue = partThreeInput.value;
  if (partThreeInputValue === "") {
    playerOneNumberError.removeAttribute("hidden")
  } 
  else {
    playerOneNumberError.setAttribute("hidden", true);
    partThree.setAttribute("hidden", true);
    partFour.removeAttribute("hidden");
    // partFourHeading.innerHTML = partThreeInput.value;
  }
});


// ************************************
partFourBtn.addEventListener("click", () => {
  let partFourInputValue = partFourInput.value;
  if (partFourInputValue === "") {
    playerTwoNameError.removeAttribute("hidden")
  } 
  else {
    playerTwoNameError.setAttribute("hidden", true);
    partFour.setAttribute("hidden", true);
    partFive.removeAttribute("hidden");
    partFiveHeading.innerHTML = partFourInput.value;
  }
});


// ************************************
partFiveBtn.addEventListener("click", () => {
  let partFiveInputValue = partFiveInput.value;
  if (partFiveInputValue === "") {
    playerTwoNumberError.removeAttribute("hidden")
  } 
  else {
    playerTwoNumberError.setAttribute("hidden", true);
    partFive.setAttribute("hidden", true);
    partSix.removeAttribute("hidden");
    // partFourHeading.innerHTML = partThreeInput.value;
  }
});


// ************************************
partFiveBtn.addEventListener("click", () => {
  if (partThreeInput.value === partFiveInput.value) {
    partSixHeading.innerHTML =
      "Congratulation..! <br><br> Player Two <span style = 'color:teal'>" +
      partFourInput.value +
      "</span> Is Win..!";
    partFourInput.innerText.color = "teal";
    partSixBtn.style.background = "teal";
  } 
  else {
    partSixHeading.innerHTML = "Congratulation..! <br><br> Player One <span style = 'color:teal'>" + partTwoInput.value + "</span> Is Win..!";
    partTwoInput.innerText.color = "teal";
    partSixBtn.style.background = "teal";
  }
});

partSixBtn.addEventListener("click", () => {
  partSix.setAttribute("hidden", true);
  partOne.removeAttribute("hidden");
  partTwoInput.value = "";
  partThreeInput.value = "";
  partFourInput.value = "";
  partFiveInput.value = "";
});