import multer from "multer";
import path from "path";
import fs from "fs";

// Garante que a pasta de uploads exista
const uploadDir = "public/uploads";
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    // 1. ONDE SALVAR:
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    // 2. NOME DO ARQUIVO:
    filename: (req, file, cb) => {
        // Gera um nome único para evitar que fotos com mesmo nome se substituam
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        const extensao = path.extname(file.originalname); // ex: .jpg, .png
        cb(null, `produto-${uniqueSuffix}${extensao}`);
    },
});

// Filtro opcional: Aceitar apenas imagens
const fileFilter = (
    req: any,
    file: Express.Multer.File,
    cb: multer.FileFilterCallback,
) => {
    if (file.mimetype.startsWith("image/")) {
        cb(null, true);
    } else {
        cb(new Error("Apenas imagens são permitidas!"));
    }
};

export const upload = multer({ storage, fileFilter });
