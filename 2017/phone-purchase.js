// run in src-js.html
// updated Nov, 2026

"use strict";

var TAX_RATE = 0.08;
var PHONE_PRICE = 500.00;
var ACCESSORY_PRICE = 30.00;
var SPENDING_THRESHOLD = 800.00;
var STARTING_BANK_BALANCE = prompt('what is your staring bank balance? ');
// var STARTING_BANK_BALANCE = 3000.00;
var total;
var bankBalance = STARTING_BANK_BALANCE;

document.writeln("Here's your balance after each purchased phone")
document.writeln("Starting bank balance is ", STARTING_BANK_BALANCE,'<br>')

function calculateTax(taxable_amount) {
    var tax = taxable_amount * TAX_RATE;
return tax
}

function dollarFormat(price) {
    return '$' + price.toFixed(2);
}

while (true) {
   let subTotal = PHONE_PRICE + ACCESSORY_PRICE;
    total = subTotal + calculateTax(subTotal);
    if ((total >= SPENDING_THRESHOLD) || (total > bankBalance)) {
			  break; }
    bankBalance -= total; 
	  document.writeln('purchase phone and accessories at '
			+ dollarFormat(total) + ',bank balance is '
			+ dollarFormat(bankBalance));
}

if (total >= SPENDING_THRESHOLD) {
    document.writeln('Total of ' + dollarFormat(total)
			+ ' exceeded threshold of ' + dollarFormat(SPENDING_THRESHOLD));
}
else {
    document.writeln('Oops, ran out of money. Total of ' +  dollarFormat(total) +
			' exceeded bank balance of ' + dollarFormat(bankBalance));
}

