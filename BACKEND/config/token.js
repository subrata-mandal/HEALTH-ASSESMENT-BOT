import jwt from "jsonwebtoken";

const gentoken= async (id)=>{

    try {
        const token = jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"1d"});
        return token;
    } catch (error) {

       
    }
}

    export default gentoken;