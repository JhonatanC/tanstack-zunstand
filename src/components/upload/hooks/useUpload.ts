import { useRef } from 'react';
import axios from 'axios';
import useProgressBar from '../../../store/progress-bar/progress-bar';

export const useUpload = () => {
  const dropzoneRef = useRef(null);
  const { setIsLoading } = useProgressBar();

  const handleDragOver = (event: any) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDrop = (event: any) => {
    event.preventDefault();
    event.stopPropagation();
    const files = event.dataTransfer.files;

    // Utilizar aquí TanStack Query.

    const progress = axios.post('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      onUploadProgress: function (progressEvent: any) {
        console.log(progressEvent);
      },
    });

    console.log(progress);

    setIsLoading();

    if (files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        console.log(file);
        // console.log(`File Name: ${file.name}`);
        // console.log(`File Size: ${file.size} bytes`);
        // console.log(`File Type: ${file.type}`);

        // You can now process the file, for example, by using FileReader
        // const reader = new FileReader();
        // reader.onload = function(e) {
        //   console.log(e.target.result); // The file's content
        // };
        // reader.readAsText(file); // Or readAsDataURL, etc.
      }
    } else {
      console.log('No files were dropped.');
    }
  };

  return {
    dropzoneRef,
    handleDragOver,
    handleDrop,
  };
};
