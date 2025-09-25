let numStr = prompt("Enter a number:"); 
let num = Number(numStr);

if (num % 2 === 0) {
  console.log(num + " is Even");
} else {
  console.log(num + " is Odd");
}
let dayStr = prompt("Enter a day number (1-7):");
let day = Number(dayStr);

switch (day) {
  case 1:
  case 2:
  case 3:
  case 4:
  case 5:
    console.log("It's a weekday");
    break;
  case 6:
  case 7:
    console.log("It's the weekend");
    break;
  default:
    console.log("Invalid day");
}
