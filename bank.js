let notes=[500,200,100,50]
let quantity= [2,3,5,10]
let amount=parseInt(prompt("Enter the amount to be debited: "))
let withdraw=amount
let result=[]
let remaining=[]
let rem=0
let sum=0
let noteAmount=0


for(let i=0;i<notes.length;i++){

    for(let j=0;j<quantity.length;j++){
        if(i==j){
        sum=sum+notes[i]*quantity[j]   
        noteAmount=Math.floor(amount/notes[i])
        if(noteAmount<=quantity[j]){ 
            total=noteAmount*notes[i]
            noteAmount=noteAmount
            rem=quantity[j]-noteAmount
            amount=amount-total
            if(noteAmount>0){
            result.push(notes[i]+"x"+noteAmount)
            }
            remaining.push(notes[i]+"->"+rem)
            
        }
        else{
           total=quantity[j]*notes[i]
           noteAmount=quantity[j]
           rem=quantity[j]-noteAmount
           amount=amount-total
           if(noteAmount>0){
           result.push(notes[i]+"x"+noteAmount)
           }
           remaining.push(notes[i]+"->"+rem)
          
        }
        if(amount==0){
            break
        }
    
     
    }
    
    }   
}
if(withdraw==0){
 console.log("No notes dispensed"+"\n"+"Remaining unchanged");
 
}
else if(withdraw<=sum && amount==0){
console.log(result.toString());
console.log("Remaining: "+remaining);
}
else{
    console.log("Transaction failed");
    
}