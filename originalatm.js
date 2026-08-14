let notes = [100, 500, 50, 200, 2000, 20]
let quantity = [10, 3, 15, 5, 1, 25]
let tempNote=0
let tempQuantity=0
let wAccount = ["A1", "A1", "A2", "A1", "A3"]
let wAmount = [1850, 900, 2000, 500, 3450]
let wDay = [1, 1, 1, 2, 1]
let amount=0
let sum=0

for(i=0;i<notes.length;i++){
    for(j=0;j<notes.length-1;j++){
    if(notes[j]<notes[j+1]){
           tempNote=notes[j+1]
           notes[j+1]=notes[j]
           notes[j]=tempNote
           tempQuantity=quantity[j+1]
           quantity[j+1]=quantity[j]
           quantity[j]=tempQuantity
    }
}
}
console.log(notes);
console.log(quantity);

for(i=0;i<notes.length;i++){
    amount=wAmount[i]
    
    for(j=0;j<notes.length;j++){
        if(i==j){
        sum=sum+notes[i]*quantity[j]
        noteAmount=Math.floor(noteAmount/notes[i])
        }
        for(i=0;i<notes.length;i++){
                for(j=0;j<notes.length;j++){
                    
            }
        }
    }
}