import path from "node:path";
import { FirebaseProvider } from "../../pkg/email/firebase";
import fs from "node:fs";

    const filePath = path.resolve(
    process.cwd(),
    "src",
    "lib",
    "config",
    "social-app-3cefb-firebase-adminsdk-fbsvc-95c31618f5.json"
    );
const content = fs.readFileSync(filePath, "utf-8");
const config = JSON.parse(content);

export const firebaseProvider = new FirebaseProvider(config);