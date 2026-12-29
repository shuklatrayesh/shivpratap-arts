import { UploadApiResponse } from "cloudinary";
import { Readable } from "stream";
import cloudinary from "../config/cloudinary";

export function uploadToCloudinary(
    fileBuffer: Buffer
): Promise<UploadApiResponse> {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "shivpratap-arts/products",
            },
            (error, result) => {
                if (error) {
                    reject(error);
                    return;
                }

                if (!result) {
                    reject(new Error("Cloudinary upload failed"));
                    return;
                }

                resolve(result);
            }
        );

        const readableStream = new Readable();

        readableStream.push(fileBuffer);
        readableStream.push(null);

        readableStream.pipe(uploadStream);
    });
}