let boyName = prompt("enter boy name");
let girlName = prompt("enter girl name");

let lovePercentage = Math.floor(Math.random()*101);
 
console.log("Love Calculator ");
console.log("Percentage", lovePercentage + "%");

if(lovePercentage >= 80){
    console.log("True love ❤️")
}
else if(lovePercentage >= 60){
    console.log("made for each other 🫶")
}
else if(lovePercentage >= 40){
    console.log("Best friend 🤞")
}
else if(lovePercentage >= 20){
    console.log("Break up done 👍")
}
else {
    console.log("Bhad me jao!")
}