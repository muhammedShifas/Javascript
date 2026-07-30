let arr=[29, 10, 14, 37, 13]
let temp=0
let small=0
for(let i=0;i<arr.length;i++){
    small=arr[i]
    for(let j=0;j<arr.length;j++){
        
        if(arr[j]>small){
            small=arr[j]
            arr[j]=arr[i]
            arr[i]=small
        }
    }
}
console.log(arr);
