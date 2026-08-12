let arr=[10, 10, 10, 10, 10, 10]
let num= parseInt(prompt("Enter the number to be deleted: "))
let count=0

for(let i=0;i<arr.length;i++){
    if(arr[i] != num){
        arr[count]=arr[i]
        count++
    }    
}
arr.length=count
console.log(arr);

