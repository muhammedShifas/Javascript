let arr=[1,1,2,2,3]   
let count=0
let mostFrequent=0
let frequency=0
let element=0
let found=0
let secondFrequency=0
let secondlargest=0

for(i=0;i<arr.length;i++){
    if(element != arr[i]){
    count=0
    for(j=0;j<arr.length;j++){
        if(arr[i]==arr[j]){
             count++
             }           
            if(j==arr.length-1 && count>frequency){
                secondFrequency=frequency
                secondlargest=mostFrequent
                frequency=count
                mostFrequent=arr[i]
                
             }
             else if(j==arr.length-1 && count==frequency){
                frequency=count
                // mostFrequent=arr[i]
             }
             else if(j==arr.length-1 && count>secondFrequency){
                secondlargest=arr[i]
                secondFrequency=count    
             }
        

}
element=arr[i]
    }
}
console.log(secondlargest+" appears "+secondFrequency+" times");





