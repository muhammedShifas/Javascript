let arr=[64, 34, 25, 12, 22, 11, 90]
let temp=0

for(let i=0;i<arr.length;i++){
    for(let j=1;j<arr.length;j++){
        if(arr[j]<arr[j-1]){
            temp=arr[j-1]
            arr[j-1]=arr[j]
            arr[j]=temp       
        }
    }
   
}
console.log(arr);

