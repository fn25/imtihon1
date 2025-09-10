function aniqla(day1) {
    let res=[]
    let tr=""
    const raqamlar="0123456789"
    for(let i=0; i<day1.length-1; i++){
        const harf=day1[i]
        if(raqamlar.includes(harf)){
            tr +=harf
        }else{
            if(tr.length>0){
                res.push(parseInt(tr,10))
                tr=""
            }}
    }
    if(tr.length>0){
        res.push(tr)
    }
    return res
}
function oy(sentence){
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ]
    const kicik = sentence.toLowerCase();
    const topil = [];
    for (const oy of months) {
      if (kicik.includes(oy.toLowerCase())) {
        topil.push(oy);
      }
    }
    return topil

}
function hoursBetweenDays(day1,day2){
    let res=0
    kun1=aniqla(day1)
    kun2=aniqla(day2)
    oy1=aniqla(day1)
    oy2=aniqla(day2)
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ]
    let index1=months.indexOf(oy1)
    let index2=months.indexOf(oy2)
    if(index1>index2){
        res=(index2-index2)*30*24
    }else if(index1<index2){
        return "xatolik"
    }
    res +=(kun2-kun1)*24

    return res
}
console.log(hoursBetweenDays("25-october", "octoberning 27chisi"))

