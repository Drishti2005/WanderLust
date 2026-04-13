const mongoose=require("mongoose");
const Listing=require("../models/listing.js");
const initData=require("./data.js");


const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
main()
    .then(()=>{
        console.log("connected to db");
    })
    .catch((err)=>{
        console.log(err);
    });

async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDb=async ()=>{
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>({...obj,owner:"69c9cb6c8cc77bd18ee7bacf"}));
    await Listing.insertMany(initData.data);
    console.log("Data was initialized");
}

initDb();