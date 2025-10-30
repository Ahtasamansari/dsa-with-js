let data= []
let arrSize = 5;
let maxlength = data.length;

function push(newval){

     if (maxlength > arrSize) {
          alert('stack is full '+newval)
          
     }
     data[arrSize]=newval;
      arrSize +=1;
      
      
     }

function pop() {
     if (maxlength >0) {
          maxlength -=1;
          data.length = arrSize;
          
     }
     
}     
     push(3)
     push(37)
     push(4)

     console.log(data);