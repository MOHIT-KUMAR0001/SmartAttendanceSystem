import { qrPayloadGenerator, verfyQrToken } from "../services/qr.jwt.payload.js";

export const generateQrToken = async (req, res) => {
    try {
        const qrToken = qrPayloadGenerator(req.user._id)
        return res.status(200).send({ success: true, token: qrToken })
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
}


export const qrScanner = async (req, res, next) => {
    try {
        const { token } = req.query;
        if (!token) {
            return res.status(400).send({ success: true, message: "Token is required" })
        }
        const id = await verfyQrToken(token)
        console.log(`QR Token verified for teacher ID: ${id}`);
        req.teacher = id
        next();
    } catch (error) {
        if (!error.message) {
            return res.status(400).send({ message: "Invalid Token", error: error.toString() })
        }
        return res.status(400).send({ message: error.message });
    }
}


