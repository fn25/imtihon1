function task1(ls){
    let map=new Map()
    for(let soz of ls){
        let rev=soz.split("").sort().join("")
        if(map.has(rev)){
            map.get(rev).push(soz)
           
        }else{
            map.set(rev,[soz])
        }
    }
    let  arr=Array.from(map.values())
    return arr
    
}
console.log(task1(["bat", "tab", "tap", "pat", "cat"]))