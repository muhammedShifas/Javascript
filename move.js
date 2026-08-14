let arr=[0, 0, 10, 20, 30]
let j=0
let temp=0

for(let i=0;i<arr.length;i++){
    if(arr[i]!=0){
        temp=arr[i]
        arr[i]=0
        arr[j]=temp
        j++
    }
}
console.log(arr);
