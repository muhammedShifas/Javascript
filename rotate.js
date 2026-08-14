let arr=[10, 20, 30, 40, 50]
let temp=arr[arr.length-1]
for(let i=arr.length-1;i>=0;i--){
    
    if(i==0){    
        arr[i]=temp
    }
    else{
        arr[i]=arr[i-1]    
    }
    
}
console.log(arr);
