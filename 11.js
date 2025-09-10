function capitalizeEnds(word){
    n=word.length
    let res=""
    if(n<=8) return "Xatolik 8 tadan kam harf"
    for(let i=0; i<n; i++){
        if(i==0 || i==1 || i==n-1 || i==n-2){
            t=word[i].charCodeAt(0)
            t -=32
            r=String.fromCharCode(t)
            res +=r
            continue
        }
        res +=word[i]
    }
    return res
}
console.log(capitalizeEnds("javascript"))