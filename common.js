let A=[10,20,30]
let B=[4,5,6] 
let found=false

for(i=0;i<A.length;i++){
    for(j=0;j<B.length;j++){
    if(A[i]==B[j]){
        console.log(A[i]);
        found=true
        break
        
    }
}
}
if(found==false){
    console.log("No common element");
    
}