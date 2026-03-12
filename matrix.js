let matrix = []
let sor = 3
let oszlop = 3
let min = 0
let max = 9

for (let i = 0; i < sor; i++) {
    let matrixSor = []
    for (let j = 0; j < oszlop; j++) {
        let randomNumber = Math.floor(Math.random() * (max - min + 1)+ min)
        matrix.push(random)
        //console.log(randomNumber)
    }
    matrix.log(matrixSor)
}
console.log(matrix)

let matrixkiiras = ""
for(const sor of  matrix) {
     for (const element of sor) {
        matrixkiiras += element + ""
     }
     matrixKiiras += elemet + "\n"
}

console.log(matrixKiiras)

let matrixKiirasFor = ''
for (let i = 0; i matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++)
        matrixkiiras += element + " "
}

console.log(matrixKiirasFor)


let sorOsszegek =  []
for (const of matrix) {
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
}

oszlopOsszegek.push(oszlopOsszeg) {
    console.log(element)
}