//  type aliase

type User = {
 id: number;
  name: {
    firstName: string;
    lastName: string;
  };
  gerder: "male" | "female";
  contactNo: string;
  address: {
    divisiona: string;
    city: string;
}
}



const user2: User = {
  id: 123,
  name: {
    firstName: "md",
    lastName: "rasel",
  },
  gerder: "female",
  contactNo: "01322.",
  address: {
    divisiona: "sylhet",
    city: "rajshahi",
  },
};

const user1: User = {
  id: 123,
  name: {
    firstName: "md",
    lastName: "rasel",
  },
  gerder: "female",
  contactNo: "01322.",
  address: {
    divisiona: "sylhet",
    city: "rajshahi",
  },
};


// function 


type AddFunction = (num1:number, num2:number)=>number

const add:AddFunction = (num1, num2)=> num1 + num2