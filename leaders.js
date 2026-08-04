let arr=[16,17,4,3,5,2]


for(i=0;i<arr.length;i++){
    for(j=i+1;j<arr.length;j++){
        if(arr[i]>arr[j]){

            if(j==arr.length-1){
            if(arr[i]>arr[arr.length-1]){
                console.log(arr[i]);
                
            }
            }
        }
        else{
            break
        }
    }
}
console.log(arr[arr.length-1]);
