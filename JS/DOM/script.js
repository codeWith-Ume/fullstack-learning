// for document title/body
console.log(document.title)
console.log(document.body)
console.log(document)

// find an html element using its id
let heading = document.getElementById("heading");
console.log(heading); //returns whole h1 tag
console.log(heading.textContent) //returns text

// get element by class 
let result = document.getElementsByClassName("info");

console.log(result.length);

//select elements using HTML tag
let paragraphs = document.getElementsByTagName("p");

console.log(paragraphs.length);
console.log(paragraphs[0].textContent);
console.log(paragraphs[1].textContent);