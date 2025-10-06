const mongoose= require("mongoose")


const connectDB= async(DATABASE_URL)=>{

    const OB_OPTION={
        dbName:"crude"
    }
    const data= await mongoose.connect(DATABASE_URL,OB_OPTION)
    try {
        if(data){
        console.log("Data Base is connect successuflly")
    }else{
        console.log("Data base is not connect")
    }
    } catch (error) {
       
    }
}
module.exports=connectDB