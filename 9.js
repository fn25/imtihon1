function task9(ls){
    let res=[]
    for(let i=0; i<ls.length; i++){
        if(i%2==0){
            res.push(ls[i])
        }
    }
    return ls.concat(res)
}
console.log(task9([1,2,3,4]))