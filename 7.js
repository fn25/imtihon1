function task7(num, k) {
  let res = []
  for (let i = 0; i < num.length; i++) {
    while (k > 0 && res.length > 0 && res[res.length - 1] > num[i]) {
      res.pop()
      k--
    }
    res.push(num[i])
  }
  while (k > 0) {
    res.pop()
    k--
  }
  return res.join('') || 0
}
console.log(task7("1432219",3))