// var text  = prompt("Enter name").trim();
// var firstText = text.slice(0) 
// alert(firstText.toLowerCase(0));
// console.log(firstText.toUpperCase());

// var a = +prompt("Enter number");
// for(var i = 0; i < a; i++){
//     alert(i)
// }


var loop = prompt("Enter text").trim()
var loop2 = prompt("Enter the letter").trim()
var hisoblash = 0;
for(var a = 0; a < loop.length; a++){
    if(loop[a] === loop2){
        hisoblash++;
    }
}
alert(hisoblash)