// keyof : type operator

type RichPeaplesVehecal = {
  car: string;
  bike: string;
  cng: string;
};

type MYVehical1 = "bike" | "car" | "cng";

type MyVehical2 =  keyof RichPeaplesVehecal