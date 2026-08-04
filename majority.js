let arr=[1,2,3,3,3,2] 
let frequency=0
let majority=0
let count=arr.length/2
let majorityElement=0

for(i=0;i<arr.length;i++){
    frequency=0
    for(j=0;j<arr.length;j++){
    if(arr[i]==arr[j]){
        frequency++
        if(frequency>count){
            if(frequency>majority){
                majority=frequency
                majorityElement=arr[i]
            }
        }
     }
     
}
}if(majority==0){
    console.log("No majority element");
    
}
else{
console.log("Majority element =",majorityElement);
}