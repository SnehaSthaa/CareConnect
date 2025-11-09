import jwt from 'jsonwebtoken';
//Doctor authentication
const authDoctor = async (req, res, next) => {
  try {
    const { dtoken } = req.headers; 
    if (!dtoken) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized. Login again."
      });
    }

    const decoded = jwt.verify(dtoken, process.env.JWT_SECRET);
    req.docId = decoded.id; 

    next();
  } catch (error) {
    console.log(error);
    res.status(401).json({
      success: false,
      message: error.message
    });
  }
};

export default authDoctor;
