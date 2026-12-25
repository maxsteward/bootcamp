

// 1.) You have an array of colors. 
// 2.) Remove the first color
// 3.) add a new color "Pink" to the beginning of the array
// 4.) then take a slice of the array from the second to the fourth color.
// 5.) print the array as a string with the colors separated by a comma and a space.

// <------------------------------------------>



// my array of colors
let colors = ["Red", "Blue", "Green", "Yellow", "Purple"];

// Remove the first color
colors.shift();

// add a new color -- Pink -- to beginning of array
colors.unshift("Pink");

// take slice of array from the second to the fourth color
let slicedColors = colors.slice(1, 4);

// print array as string w/ colors separated by comma and a space
let colorsString = slicedColors.join(", ");
console.log(colorsString);


// alternatively, here's how the above is done with a function instead, which ignores the above entirely.

const colorSlice = (colors) => {

    colors.shift();
    colors.unshift("Pink");
    let slicedColors = colors.slice(1, 4)
    return slicedColors.join(", ");

}

console.log("Color slice function result:",colorSlice(colors))