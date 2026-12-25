
const areaExpression = function(length,width) {
    return length * width;
};
let area = areaExpression(10,20);

const  areaArrow = (length, width) => { 
	const area = length * width; 
	return area; 
}
console.log(area)

// alternatively:
// const areArrowFunction = (length, width) => {

// return (length * width)
// }



// scope

// globally scoped
var greeting = "sup sup"

function hello() {
let greeting = "Sup"
return greeting;

}
console.log(hello())

console.log("greeting is:", greeting);