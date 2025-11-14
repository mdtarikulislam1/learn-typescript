// spread opearetor

const friends = ["pintu", "mintu"];

const schoolfriends = ["situ", "rintu"];

friends.push(...schoolfriends);
// console.log(friends)

const user = {
  name: "torikul",
  phoneNumber: "0123156",
};

const otherinfo = {
  hoby: "coding",
  favourite: "white",
};

const userinfo = {
  ...user,
  ...otherinfo,
};

// console.log(userinfo);

// rest

const sendinvite = (...friends: string[]) => {
    friends.forEach((friend:string)=> console.log(`fgdsg ${friend}`))
};
sendinvite("pintu", "mintu", "sintu");
