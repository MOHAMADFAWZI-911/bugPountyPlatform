// Stub for OCR/KYC. Replace with real OCR provider (Tesseract, AWS Rekognition, Google Vision).
module.exports = {
  ocrExtract: async (filePath) => {
    // For MVP we return dummy extracted fields.
    return {
      name: "John Doe",
      idNumber: "ID123456",
      dob: "1990-01-01"
    };
  }
};
