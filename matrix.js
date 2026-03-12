let matrix = []
let sor = 3
let oszlop = 3
let min = 0
let max = 9

for (let i = 0; i < sor; i++) {
    let matrixSor = []
    for (let j = 0; j < oszlop; j++) {
        let randomNumber = Math.floor(Math.random() * (max - min + 1)+ min)
        matrixSor.push(randomNumber)
        //console.log(randomNumber)
    }
    matrix.push(matrixSor)
}
console.log(matrix)

let matrixkiiras = ""
for(const sor of  matrix) {
     for (const element of sor) {
        matrixkiiras += element + ""
     }
     matrixkiiras += element + "\n"
}

console.log(matrixkiiras)

let matrixKiirasFor = ''
for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++)
        matrixkiiras += element + " "
}


console.log(matrixKiirasFor)


let sorOsszegek =  []
for (const sor of matrix) {
    let sorOsszeg = 0
    for(const element of sor)  {
        sorOsszeg += element
    }
    sorOsszegek.push(sorOsszeg)
}

console.log(sorOsszegek)
for(const element of sorOsszegek) {
    console.log(element)
}


let oszlopOsszegek = []
for(let i = 0; i < matrix.length; i++) {
    let oszlopOsszeg = 0
    for (let j = 0; j < matrix[i].length; j++) {
        oszlopOsszeg += matrix[j][i]
    }
    oszlopOsszegek.push(oszlopOsszeg) 
}



let foAtloosszeg = 0
let mellekAtlooszeg = 0
for (let i = 0; i < matrix.length; i++) {
    foAtloosszeg += matrix[i][i]
    mellekAtlooszeg += matrix[i][matrix.length-1]
}

console.log("Átló")
console.log(foAtloosszeg)
console.log(mellekAtlooszeg)