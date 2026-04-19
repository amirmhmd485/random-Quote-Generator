// code 
const getQuoteButton =  document.getElementById("btn");
const quoteText = document.getElementById("Quote");
let Quotes = ['"Dont waste Youe Time bro"' , '"Now is then but then is true"' , '"The time is a sword if you dont kill him it kill you"','"years ago when i was younger"','"i kinda like she girl i know "','"she was mind and she is sweetheart "','"iam in love with a fairtyle"','"even thought we go"']
function RandomQuote(){
    quoteText.innerHTML = Quotes[Math.floor(Math.random() * Quotes.length)];
}
getQuoteButton.addEventListener("click" , RandomQuote);