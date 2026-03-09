export const convertBase64 = (file: File, maxFileSize = 512) => {
  return new Promise((resolve, reject) => {
    const fileSize = file.size / 1024;
    if (fileSize > maxFileSize) {
      reject('InvalidFileSize');
      return;
    }
    const fileReader = new FileReader();
    fileReader.readAsDataURL(file);
    fileReader.onload = () => {
      resolve(fileReader.result);
    };
    fileReader.onerror = (error) => {
      reject(error);
    };
  });
};

// export const googleAnalyticsEvent = (action: string, params: any) => {
//   if (window !== undefined) {
//     (window as any).gtag('event', action, params);
//   }
// };
