type User = {
  name: string;
  age: number;
};

type Role = {
  role: "admin" | "user";
};

// duita type aksate jora lagano
type UserWithRole = User & Role;

const user1: UserWithRole = {
  name: "torikul",
  age: 18,
  role: "admin",
};

const user2: IUser = {
  name: "mokaddis",
  age: 17,
};

// interface

interface IUser { 
  name: string;
  age: number;
}
