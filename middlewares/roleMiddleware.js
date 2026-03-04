const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).joson({message: "Access Denied"})
        }
        next();
    }
}

modeule.exports= authorizeRoles;