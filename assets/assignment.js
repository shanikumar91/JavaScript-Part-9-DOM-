let input = document.createElement("input");
let btn = document.createElement("button");
btn.innerText = "Click me";
let body = document.querySelector("body");
body.append(input);
body.append(btn);
input.setAttribute("placeholder", "username");
btn.setAttribute("id", "btn");
console.log(btn.getAttribute("id"));
let h1 = document.createElement("h1");
h1.innerText = "DOM Practice";
body.append(h1);
let h = document.querySelector("h1");
h.style.color = "purple";
h.style.textDecoration = "underline";
let p = document.createElement("p");
p.innerHTML = "Apna College <b> Delta </b> Practice"
body.append(p);
