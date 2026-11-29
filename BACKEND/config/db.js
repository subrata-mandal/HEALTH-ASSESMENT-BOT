import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "node:dns";


dotenv.config();

const LOCAL_MONGO_URI = "mongodb://localhost:27017/healthassessment";

export const resolveMongoUri = (mongoUri = process.env.MONGO_URI) => {
    const trimmedUri = mongoUri?.trim();
    if (trimmedUri) {
        return trimmedUri;
    }
    return LOCAL_MONGO_URI;
};

export const resolveDnsServers = (dnsServers = process.env.DNS_SERVERS) => {
    if (!dnsServers || !dnsServers.trim()) {
        return [];
    }

    return dnsServers
        .split(",")
        .map((server) => server.trim())
        .filter(Boolean);
};

const tryConnect = async (mongoUri) => {
    await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 5000,
    });
    console.log(`✓ MongoDB Connected Successfully using ${mongoUri}`);
};

const connectDB = async () => {
    const primaryMongoUri = resolveMongoUri();
    const dnsServers = resolveDnsServers();

    if (dnsServers.length > 0) {
        dns.setServers(dnsServers);
    }

    const maxRetries = 5;
    let retries = 0;

    while (retries < maxRetries) {
        try {
            await tryConnect(primaryMongoUri);
            return;
        } catch (err) {
            const shouldFallbackToLocal = primaryMongoUri !== LOCAL_MONGO_URI;
            retries++;
            console.error(`MongoDB Connection Error (Attempt ${retries}/${maxRetries}):`, err.message);

            if (shouldFallbackToLocal) {
                console.warn(`Falling back to the local MongoDB URI: ${LOCAL_MONGO_URI}`);
                try {
                    await tryConnect(LOCAL_MONGO_URI);
                    return;
                } catch (fallbackError) {
                    console.error("Local MongoDB fallback failed:", fallbackError.message);
                }
            }

            if (retries < maxRetries) {
                console.log("Retrying in 2 seconds...");
                await new Promise((resolve) => setTimeout(resolve, 2000));
            }
        }
    }

    const message = "MongoDB connection failed after maximum retries.";
    console.error("⚠", message);
    console.error("Make sure MongoDB is running locally or update MONGO_URI in .env");
    throw new Error(message);
};

export default connectDB;