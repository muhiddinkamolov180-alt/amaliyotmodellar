const { Stuff } = require("../Model/stuffSchema");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const stuffRegister = async (req, res) => {
  try {
    const { 
      firstname, 
      lastname, 
      phone_number, 
      login, 
      parol, 
      is_active 
    } = req.body;
    const existingStuff = await Stuff.findOne({ login });
    if (existingStuff) {
      return res.status(400).json({
        success: false,
        message: "Bu login bilan foydalanuvchi allaqachon mavjud.",
      });
    }
    const hashedParol = await bcrypt.hash(parol, 10);
    const newStuff = new Stuff({
      firstname,
      lastname,
      phone_number,
      login,
      parol: hashedParol,
      is_active, 
    });
    await newStuff.save();
    res.status(201).json({
      success: true,
      message: "Foydalanuvchi muvaffaqiyatli ro'yxatdan o'tdi.",
      data: newStuff,
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Ro'yxatdan o'tish jarayonida xato yuz berdi.",
    });
  }
};


const getStuff = async (req, res) => {
  try {
    const stuff = await Stuff.find({})
    res.json({
      success: true,
      message: "Barcha foydalanuvchilar ro'yxati olingan.",
      innerData: stuff,
    });
  } catch (error) {
    console.error("Error fetching stuff:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Foydalanuvchilarni olishda xato yuz berdi.",
    });
  }
};


const getStuffById = async (req, res) => {
  try {
    const stuffId = req.params.id;
    const stuff = await Stuff.findById(stuffId)
    if(!stuff) {
      return res.status(404).json({ message: "Stuff not found" });
    }
    res.json({ message: "Stuff found", stuff});
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error"});
  }
};


const deleteStuff = async (req, res) => {
  try {
    const stuffId = req.params.id;
    const deletedStuff = await Stuff.findByIdAndDelete(stuffId);
    if (!deletedStuff) {
      return res.status(404).json({ message: "Stuff not found" });
    }

    res.json({
      message: "Stuff deleted successfully",
      deletedStuff,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateStuff = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstname, lastname } = req.body;

    const updatedStuff = await Stuff.findByIdAndUpdate(
      id,
      { firstname, lastname, },
      { new: true}
    );
    if (!updatedStuff) {
      return res.status(404).json({
        success: false,
        message: "Stuff not found",
      });
    }
    res.json({
      success: true,
      message: "Stuff update succesfully!",
      stuff: updatedStuff,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
}


const searchStuff = async ( req, res ) => {
  try {
     const { query } = req.query;

     if (!query || typeof query !== "string") {
      return res.status(400).json({ message: "Invalid search query."});
     }

     const result = await Stuff.find({
      $or: [
        { firstname: {$regex: query, $options: "i"} },
        { lastname: {$regex: query, $options: "i"} },
        
      ],
     });
     
     if(result.length === 0){
      return res.json({ message: "Bunday foydalanuvchi topilmadi"});
     }

     res.json(result);
  } catch (error){
    console.error("Error fetching stuff:", error);
    res.status(500).json({ message: "Server error: Failed to fetch stuff."});
  }
};


const postLoginStuff = async (req, res) => {
  try {
    const { login, parol } = req.body;

    const stuff = await Stuff.findOne({ login });
    console.log(stuff);
    
    if (!stuff) {
      return res.status(401).json({
        success: false,
        message: "login is invalid",
      });
    }

    const parolMatch = await bcrypt.compare(parol, stuff.parol);
    if (!parolMatch) {
      return res.status(401).json({
        success: false,
        message: "Login or Parol is invalid!",
      });
    }

    const token = jwt.sign({ login: stuff.login}, "secret");
    return res.status(200).json({
      message: "Token",
      token: token,
    });

  } catch (error) {
    console.error("Xatolik:", error);
    return res.status(500).json({
      success: false,
      message: "Server error: An error occured during the login procces. ",
    });
  }
};
module.exports = { stuffRegister, getStuff, getStuffById, deleteStuff, updateStuff, searchStuff, postLoginStuff };
