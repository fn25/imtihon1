function umum(ls1,ls2){
    let res=[]
    for(let i of ls1){
        if(ls2.includes(i)){
            res.push(i)
        }
    }
    return res
}
console.log(umum([1, 2, 3],[2, 3, 4]))