import { useState, useEffect } from 'react';
import RNFS from 'react-native-fs';

const UseUriToUrl = (pdfUri) => {
  const [pdfKey, setPdfKey] = useState(0);
  const [updatedUrl, setUpdatedUrl] = useState('');

  // console.log("InsideHookUri:", pdfUri)

  useEffect(() => {
    if (pdfUri) {
      convertPdfUriToFileUrl(pdfUri);
    }
  }, [pdfUri]);

  const convertPdfUriToFileUrl = async (uriToUrl) => {
    setUpdatedUrl("")
    try {
      const documentDirectory = RNFS.DocumentDirectoryPath;
      const pdfFileName = `myPdf.pdf`;
      const pdfFilePath = `${documentDirectory}/${pdfFileName}`;

      // Remove the previous PDF file if it exists
      await RNFS.unlink(pdfFilePath).catch(() => {}); // Ignore if the file does not exist

      // Copy the new PDF file to the local file system
      await RNFS.copyFile(uriToUrl, pdfFilePath);

      setPdfKey((prevKey) => prevKey + 1); // Update key to re-render PDF component
      setUpdatedUrl(`file://${pdfFilePath}`); // Set the updated local file path
    } catch (error) {
      console.error('Error converting PDF URI to file URL:', error);
    }
  };

  return { pdfKey, updatedUrl };
};

export default UseUriToUrl;
