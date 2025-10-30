// // bubbel sorting in array asending order


// let data = [20,30, 10,9,8]
// for (let i = 0; i < data.length; i++) {
//      for (let j = 0; j < data.length; j++) {

//        if (data[j] > data[j+1]) {
//           let temp = data [j];
//           data [j] = data[j + 1];
//           data [j + 1] = temp;

//        }

//      }
// }

// console.log(data);


let num = [12, 3, 45, 6, 88, 9, 55, 90, 23];

num.sort((a, b) => a - b)
console.log(num)
// console.log(num.sort((a, b) => a - b))


// const numbers = [10, 5, 20, 15];

// // Default lexicographic sorting
// console.log(numbers.sort()); // [10, 15, 20, 5]

// // Numeric sorting using a comparison function
// console.log(numbers.sort((a, b) => a - b)); // [5, 10, 15, 20]