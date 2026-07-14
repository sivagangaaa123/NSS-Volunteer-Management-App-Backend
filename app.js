const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
const app=express()
app.use(cors())
app.use(express.json())
mongoose.connect("mongodb+srv://sivaganga:22youmewe22@cluster0.v60twit.mongodb.net/coursedb").then(
    () =>{
        console.log("mongodb connected")
    }
).catch(
    (error) =>{
        console.log(error)
    }
)
const NSSVolunteer=mongoose.model("NSSVolunteer",new mongoose.Schema(
    {

        VolunteerID: String,
        FullName: String,
        Email: String,
        Phone: String,
        DateofBirth: String,
        Gender: String,
        BloodGroup: String,
        Department: String,
        YearofStudy: String,
        CampName: String,
        HoursCompleted: String,
        Address: String,
        UnitNumber: String

    }
))

app.get("/test", (req, res) => {
    res.send("hello")
})

app.post("/view-all-volunteers", async(req, res) => {
    const volunteer=await NSSVolunteer.find()
    res.json(volunteer)
})
app.post("/add-volunteer", async (req, res) => {
   await NSSVolunteer.create(req.body)
    res.json({"status": "success"})
})
app.listen(3500, () => {
    console.log("server started")
})
