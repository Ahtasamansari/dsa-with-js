// Merging two arrays in new arrays

// let data1 = [11, 12, 13, 14, 15, 16, 17];
// let data2 = [17, 16, 15, 14, 13, 12, 11];
// let data3 = [];

// for (let i = 0; i < data1.length; i++) {
//     data3[i] = data1[i]
// }
// for (let i = 0; i < data2.length; i++) { //again loop start now data 2
//     data3[data1.length + i] = data2[i]
// }
// console.log(data3);

// // array ko reverse kase kre
// let array1=[22,333,44,55]
// let array2=[33,5,6,7,8]
// let array3 =[...array1,...array2]// merging for array in new line 
// // array.reverse()
// console.log(array3);

// function element(){

// let data= [12,32,43,55,67,88,99]
// let position=document.getElementById('position').value;                    // create the possition array variables
// position=parseInt(position)

// for(let i=position; i<data.length-1; i++){

//     data[i]=data[i+1]         // to jump the next array possiotion valu
// }
// data.length=data.length-1;     // to fix the array of length
// console.log(data);
// }


// let arr1 =[11,22]
// let arr2 =[11,22]

// arr2.reverse()
// console.log(arr2);

// let arr3=[];
// for (let i = 0; i < arr1.length; i++) {
//      arr3[i]=arr1[i]     
// }
// for (let i = 0; i < arr2.length; i++) {
//      arr3[arr1.length +i]=arr2[i];
// }
// console.log(arr3);



// merging two array in javascript in dsa 
let arr1 = [22,33,44,55]
let arr3 = [99,66,77,44]
let arr4 = [];

for (let i = 0; i < arr1.length; i++) {
     arr4 [i]= arr1[i];     
}
     for (let i = 0; i < arr4.length; i++) {
          
          arr4[arr1.length + i] =arr3[i]
}
     console.log(arr4);


