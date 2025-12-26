import fs from "fs";

export const removeFile = (filePath: string) => {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log('[removeFile] removed ', filePath);
      return true;
    } else {
      console.log("[removeFile] not exists!");
      return true;
    }
  } catch (e) {
    console.log("[ERROR][removeFile]", e);
    return false;
  }
};
