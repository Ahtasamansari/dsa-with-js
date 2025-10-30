// function apple(x) {
//      console.log(x);
//      if (apple < 10) {
//      }
//      apple(x++)

// }

// let data = apple(12)
// console.log(data);
//

// recursion function there are will be execute
function coding(number) {
  if (number === 0) {     //check the condition ===0 
    console.log("coding has done");
    return;
  } else {
       console.log("coding again and again");
       coding(number - 1);
  }
}
coding(5);
 