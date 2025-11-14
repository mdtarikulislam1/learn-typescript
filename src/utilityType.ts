// utility types 

type Product = {
    id:number,
    name:string,
    price:string,
    stock:number,
    color:string
}

// TODO akane ami jegulo dibo sudu seguloi pabo
type ProductSummary = Pick<Product,'id'|'name'|'price'>

// TODO akane jegulo dibo segulo bade sob pabo
type ProductWithoutStock = Omit<Product, 'stock'>

// TODO sob kisoi takte hobe 
type ProductWithColor = Required<Product>

// TODO sob golo kei optional banai dibe 
type ProductWithOptional = Partial<Product>

// TODO sob guloke readonly kore dibe mane value change korte parbona 
type ProductReadOnly = Readonly<Product>


