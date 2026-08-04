let arr=[5, 2, 1, 5, 3, 5, 2, 2, 5]   
let count=0
let frequency=0
let mostFrequent=0


for(let i=0;i<arr.length;i++){
    count=0
    for(let j=0;j<arr.length;j++){
    if(arr[i]==arr[j]){
       count++
       if(count>frequency){
        frequency=count
        mostFrequent=arr[i]
       }
        
}
}
}
console.log(mostFrequent+" appears "+frequency+" times");
