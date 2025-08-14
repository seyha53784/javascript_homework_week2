// exercise 1
// add and remove fruits
let fruits = ['apple', 'banana'];

// 1. Add "mango" to the end
fruits.unshift('mango');

// 2. Remove the last fruit and store it in a variable
let removedFruit = fruits.pop();

// 3. Print the removed fruit and the updated array
console.log(removedFruit);
console.log(fruits);

// exercise 2
// insert at beginning
let colors = ['red', 'green'];
// 1. Add "blue" and "yellow" to the beginning
colors.unshift('blue', 'yellow');
// 2. Remove the first element and store it in a variable
let removedColor = colors.shift();
// 3. Print the removed color and the updated array
console.log(removedColor);
console.log(colors);


//ex3
fruits = ['apple', 'banana', 'orange'];
console.log(fruits.join('_'));

//ex4
let numbers = [1, 2, 3, 4, 5];
numbers.splice(2,3, 99,100);
console.log(numbers);

//ex5
let arr1 = ['banana', 'apple'];
let arr2 = ['mango', 'pear'];

let combined = arr1.concat(arr2);
console.log(combined);
combined.sort();
console.log(combined);

//ex6
let nested = [1, [2, [3, 4]], 5, [6, 7]];
let flatArray = nested.flat(2);
console.log(flatArray);
