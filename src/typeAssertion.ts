let anything: any;

anything = 222;

const kgToGmConverter = (input:string | number) => {
if(typeof input === 'number'){
    return input *1000
}else if(typeof input === "string"){
  return input
}
};

const result1 = kgToGmConverter(2)
const result2 = kgToGmConverter('2')

console.log(result1)
console.log(result2)