let arr=[2,3,5]
let mul=0

for(i=0;i<arr.length-1;i++){
    for(j=i+1;j<arr.length;j++){
        mul=arr[i]*arr[j]
        console.log(arr[i]+" x "+arr[j]+" = "+mul)
        
    }
}
