let arr = [-1, -3, -5]
let min=0
let max=0
let found=false
let flag=0
let newElement=0




for(i=0;i<arr.length;i++){
  
    if(found==false){
        min=arr[i]
        max=arr[i]
        found=true
    }
    else{
        if(arr[i]<min){
            min=arr[i]
        }
    }
    if(arr[i]>max){
        max=arr[i]
    }
}

newElement=min

for(i=min;i<max;i++){
    
    newElement=newElement+1
     for(j=0;j<arr.length;j++){

        if(newElement<=max && newElement == arr[j]){
            break
        }
        else if(j==arr.length-1 && newElement != arr[j]){
             console.log(newElement);
             flag=1
        }
     }

}
if(flag==0){
    console.log("No missing values");
    
}
 
 
 
 
