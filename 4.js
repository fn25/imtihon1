
function task3(suz1,suz2){
    if(suz1.length !==suz2.length) return false
    const map1 = new Map()
    const map2 = new Map()
    for (let i = 0; i < suz1.length; i++) {
        const ch1 = suz1[i]
        const ch2 = suz2[i]
        if(map1.has(ch1)){
        if(map1.get(ch1)!==ch2) {
            return false}
        }else{
        map1.set(ch1,ch2)
        }
        if(map2.has(ch2)){
        if(map2.get(ch2)!==ch1) {
            return false}
        }else{
        map2.set(ch2,ch1)
        }
    }
    return true
}

console.log(task3("egg","add"))
console.log(task3("hello","salom"))