function task6(ls){
    let res=[]
    let map=new Map()
    let hal=ls.length/2
    for(let i of ls){
        if(map.get(i)){
            map.set(i,(map.get(i)+1))
        }else{
            map.set(i,1)
        }
    }
    
    for(let i of ls){
        if(map.get(i)>hal && !res.includes(i)){
            res.push(i)
        }
    }
    return res.join(" ")
}
console.log(task6([3, 3, 4, 2, 3, 3, 3]))