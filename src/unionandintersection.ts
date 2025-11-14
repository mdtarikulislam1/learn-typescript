type UserRole = "admin" | "user";

const getDashboard = (role: UserRole) => {
  if (role === "admin") {
    return "admin DashBoard";
  } else if (role === "user") {
    return "user DashBoard";
  } else {
    return "guest dashboard";
  }
};
getDashboard("user");

// intersection &

type Employ = {
  id: string;
  name: string;
  phoneNo: string;
};

type Manager = {
  designation: string;
  teamSize:number
};

type EmployManager = Employ & Manager

const ChowdhuryShub: EmployManager ={
  id:'21',
  name:'chowdhury Shaheb' ,
  phoneNo:'0122',
  designation:'manager',
  teamSize:20
}