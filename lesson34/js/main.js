// function printNames(){
//     document.write("Emir");
//     document.write("<br>");
//     setTimeout(function(){document.write("Etnik");},3000);
//     document.write("veron");
// }

// printNames();


var colors = ['red','green','blue','purple'];

function changeBgColor(){
    document.querySelector('body').style.background=
    colors[Math.floor(Math.random()*colors.length)];
}


var names = ["etnik","sali",'andi','riad'];

function changeNames(){
    document.querySelector('body').innerHTML=
    colors[Math.floor(Math.random()*Names.length)];
}

setInterval(() => {
    
}, interval);