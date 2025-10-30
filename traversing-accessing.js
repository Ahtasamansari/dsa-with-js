// let data = [12,13,14,15,16,17,18,19,20]
// data.splice(2,1,)
// // console.log(data);

// let num = [10, 20, 30, 40, 50, 60, 70, 80]
// let item = 70;

// let index =undefined;
// for ( i = 0; i < num.length - 1; i++)
//      {
//     if (num [i] === item) {
//         index = [i]
//         break;
//     }
// }
// console.log(index);


// let array = [23,45,66,77,88,9]
// let index =2;
// console.log(array[index]);
// // for (let i = 0; i < array.length; i++) {
    

// // }

 let arr =[23,44,55, 77, 90, 33,45,65]

    function clickble() {
      let el = document.getElementById("element").value // . value() method se hame user input value milti hai
      if (el<arr.length && typeof parseInt(el)==="number"){
        alert(arr[el])
      }
      else if(el<arr.length && typeof parseInt(el)!=='-1'){
        alert(arr[el])
      }
        else{
          alert ("Plese Enter the valid number")
        }
        
      }