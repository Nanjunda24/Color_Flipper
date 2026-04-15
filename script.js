// const $green=document.querySelector("#green");
// const $red=document.querySelector("#red");
// const $pink=document.querySelector("#pink");
// const $random=document.querySelector("#random");
// let $blue =document.querySelector("blue");



function blue(){
  document.body.style.backgroundColor='blue';
}


function green(){
    document.body.style.backgroundColor="green";
}

function red(){
    document.body.style.backgroundColor="red";
}

function pink(){
    document.body.style.backgroundColor='pink';
}


function random(){
   
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  document.body.style.backgroundColor= color;
}

