import jwt from 'jsonwebtoken';
export const qrPayloadGenerator = (userId) => {
    console.log(`this is userr id ${userId}`)
    try {
        if (!userId) {
            throw new Error('teacherId required');
        }
        return jwt.sign({ teacherId: userId }, process.env.QR_JWT_SECRET, { expiresIn: '5s' });
    } catch (err) {
        console.log(err);
        throw new Error('Could not generate QR token');
    }
}

export const verfyQrToken = async (token) => {
    try {
        const Verify = jwt.verify(token, process.env.QR_JWT_SECRET)
        if (!Verify) {
            throw new Error("invalid token")
        }
        return Verify;
    } catch (error) {
        console.log(error)
        throw new Error("invalid token")
    }
}




