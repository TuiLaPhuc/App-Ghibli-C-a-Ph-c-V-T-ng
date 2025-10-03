const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      // result is a data URL like "data:image/jpeg;base64,LzlqLzRBQ...". We only want the part after the comma.
      const encoded = reader.result?.toString().split(',')[1];
      if (encoded) {
        resolve(encoded);
      } else {
        reject(new Error("Failed to read file as base64."));
      }
    };
    reader.onerror = error => reject(error);
  });
};

// Fix: `InlineDataPart` is not an exported type from '@google/genai'. 
// The import has been removed and the return type has been defined inline.
export const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string; } }> => {
    const base64EncodedData = await fileToBase64(file);
    return {
      inlineData: {
        data: base64EncodedData,
        mimeType: file.type,
      },
    };
}
