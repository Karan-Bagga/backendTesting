export const authMiddleware = async (req,res,next) => {
    console.log(req.session)
    if(!req.session.userId){
        res.json({message:"unauthorized"})
    }
    next()
}  