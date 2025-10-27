const adminAuth = (req, res, next) => {
    console.log('Admin auth middleware triggered');
    const token = 'admin';
    if (token === 'admin') {
        next();
    } else {
        res.status(403).send('Forbidden');
    }
}
const userAuth = (req, res, next) => {
    console.log('Admin auth middleware triggered');
    const token = 'admin';
    if (token === 'admin') {
        next();
    } else {
        res.status(403).send('Forbidden');
    }
}

module.exports = {adminAuth,userAuth};