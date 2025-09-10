function tekshir(email) {
  const ls = email.split('@')
  console.log(ls)
  if (ls.length !== 2) {
    return  'false (@ yuq)'}
const bir = ls[0]
const ikki = ls[1]
  if (bir.length === 0 || ikki.length === 0) {
    return  'false(bush kirdyz)'
  }
  if (ikki.indexOf('.') === -1) {
    return 'false(nuqta yuq)'
  }
  if (ikki.endsWith('.')) {
    return 'false(nuqta bilan tugamaydi)' 
  }
  return 'true'
}

console.log(tekshir("@helloloremipsum"))
