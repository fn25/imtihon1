function eng(arr,k) {
    let res=[]
    for(let i=arr.length-1; i>arr.length-4; i--){
        res.push(arr[i])
    }
    res.reverse()
    for(let i=0; i<=arr.length-4; i++){
        res.push(arr[i])
    }
    return res
}

console.log(eng([1,2,3,4,5,6,7],3))