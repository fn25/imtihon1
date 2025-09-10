function uchra(ls,h){
    let cnt=0
    for(let i of ls){
        for(let f of i){
            if(f==h){
                cnt+=1
            }
        }
    }
    return cnt
}
console.log(uchra(["hello", "string hello", "world is beautiful"],"e"))