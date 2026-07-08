var fans = document.querySelector(".fans");
var fish = document.querySelector(".fish");
var pets = document.querySelector(".pets");


fans.addEventListener("mouseover", function () {
    fans.innerText = "123k";
});

fish.addEventListener("mouseover", function (){
    fish.innerText = "47k";
});

pets.addEventListener("mouseover", function () {
    pets.innerText = "20k";
});





button.addEventListener("click", function () {
  if (cat.classList.contains("show")) {
    cat.classList.remove("show");
    button.innerText = "Wait, come back!";
    button.classList.add("disappear");
 //   console.log("Yes.");
  } else {
    cat.classList.add("show");
    button.innerText = "Shoo, cat!";
    button.classList.remove("disappear");
  //  console.log("No.");
}
});