const { Branch } = require("../Model/branchSchema");
const { branch } = require("../routes/branchRout");

const postBranch = async (req, res) => {
  try {
    const {
      name,
      address,
      call_number,
    } = req.body;
    const existingBranch = await Branch.findOne({ name });
    console.log(existingBranch);
    if (existingBranch) {
      return res.status(400).json({
        success: false,
        message: "Bu nom bilan ro'yxatdan o'tkazilgan Yirik kampaniya mavjud.",
      });
    } else {
        const newBranch = new Branch({
            name,
            address,
            call_number,            
        });
        await newBranch.save();
        return res.status(201).json({
            success: true,
            message: "Ro'yxatdan 'otkazish movaffaqiyatli yakunlandi.",
        });
    }
  } catch (error) {
    console.error("Xato:", error);
    return res.status(500).json({
        success: false,
        message: "Server xatosi: Ro'yxatdan o'tkazish jarayonida xato yuz berdi.",
    });
  } 
};


const getBranch = async (req, res) => {
  try {
    const branch = await Branch.find({});
    res.json({
      success: true,
      message: "Barcha Yirik kampaniyalar ro'yxati olingan.",
      innerData: branch,
    });
  } catch (error) {
    console.error("Error fetching branch:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Yirik kampaniyani olishda xato yuz berdi.",
    });
  }
};


const getBranchById = async (req, res) => {
  try {
    const branchId = req.params.id;
    const branch = await Branch.findById(branchId);
    if (!branch) {
      return res.status(404).json({ message: "Branch not found" });
    }
    res.json({ message: "Branch found", branch });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const deleteBranch = async (req, res) => {
  try {
    const branchId = req.params.id;
    const deletedBranch = await Branch.findByIdAndDelete(branchId);

    if (!deletedBranch) {
      return res.status(404).json({ message: "Branch not found" });
    }
    res.json({
      message: "Branch deleted successfully",
      deletedBranch,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


const updateBranch = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, address } = req.body;

    const updatedBranch = await Branch.findByIdAndUpdate(
      id,
      { name, address },
      { new: true}
    );
    if (!updatedBranch) {
      return res.status(404).json({
        success: false,
        message: "Branch not found",
      });
    }
    res.json({
      success: true,
      message: "Branch update succesfully!",
      branch: updatedBranch,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};


const searchBranch = async ( req, res ) => {
  try {
     const { query } = req.query;

     if (!query || typeof query !== "string") {
      return res.status(400).json({ message: "Invalid search query."});
     }

     const result = await Branch.find({
      $or: [
        { name: {$regex: query, $options: "i"} },
        { address: {$regex: query, $options: "i"} },
        { call_number: {$regex: query, $options: "i"} },
      ],
     });
     
     if(result.length === 0){
      return res.json({ message: "Bunday Yirik kampaniya malumotlari topilmadi"});
     }

     res.json(result);
  } catch (error){
    console.error("Error fetching branch:", error);
    res.status(500).json({ message: "Server error: Failed to fetch branch."});
  }
};
module.exports = { postBranch, getBranch, getBranchById, deleteBranch, updateBranch, searchBranch };
