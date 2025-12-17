import multer from "multer";
import path from "path";

// storage setup
const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, "uploads/"); // save images inside /uploads
    },
    filename(req, file, cb) {
        cb(
            null,
            `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
        );
    },
});

// file filter (only images)
function checkFileType(file, cb) {
    const filetypes = /jpg|jpeg|png|gif|ico|avif|webp/;
    const extname = filetypes.test(
        path.extname(file.originalname).toLowerCase()
    );
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
        cb(null, true);
    } else {
        cb(new Error("Images only!"));
    }
}

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        checkFileType(file, cb);
    },
});

export default upload;