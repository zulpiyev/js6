let number = +prompt("Son kirting");
while (isNaN(number) || number <=0) {
    number = +prompt("Son kirting");
}
let son = +prompt("Daraja kirting");
while (isNaN(son) || son <=0) {
    son = +prompt("Daraja kirting");
}
let raqam = 1;
for (let i = 1; i <= son; i++) {
    raqam *= number;
}
  alert(raqam);