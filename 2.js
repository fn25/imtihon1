function task2(ls){
    let map=new Map()
    for(let i of ls){
        map.set(i,(map.get(i)  || 0)+1)
    }
    console.log(map)

    return ls.sort((a,b)=>{
        tez=map.get(b)-map.get(a)
        if(tez==0){
            return a-b
        }
        return tez
    })
}
console.log(task2([4,1,2,1,2,3,3,3]))