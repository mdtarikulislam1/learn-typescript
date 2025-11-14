// ? list
// TODO function
// TODO arrow function

function addnormal(num1:number,num2:number):number{
return num1 +  num2
}

addnormal(1,2)

const addarrow = (num1:number,num2:number):number=>num1+num2

addarrow(5,5)


// object => function => method 

const poorUser = {
    name: "torikul",
    balance:0,
    addBalance(value: number):number{
        const totalValue = this.balance + value
        return totalValue
    }
}

const arr:number[] = [1,2,5,8]

const sqrarray= arr.map((elem:number) :number => elem * elem)
console.log(sqrarray)