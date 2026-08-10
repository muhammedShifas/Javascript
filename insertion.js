let arr=[1,2,3,4,5]
let element=parseInt(prompt("enter the element to be inserted: "))
let position=parseInt(prompt("enter the position to be inserted: "))





for(i=arr.length;i>=position;i--){
    
    arr[i]=arr[i-1]
    if(i==position){
        arr[i]=element
    }
}

console.log(arr);
