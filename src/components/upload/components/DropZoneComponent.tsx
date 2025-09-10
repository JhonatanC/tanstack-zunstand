import useProgressBar from '../../../store/progress-bar/progress-bar';
import { ProgressBar } from '../../shared/ProgressBar';
import { useUpload } from '../hooks/useUpload';

export const DropZoneComponent = () => {
  const { dropzoneRef, handleDragOver, handleDrop } = useUpload();
  const { isLoading } = useProgressBar();

  return (
    <>
      <div
        ref={dropzoneRef}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        id="dropzone"
      >
        <h2>Arrastar archivos</h2>
        <p>Los formatos permitidos son: .wav y .mp3</p>
      </div>
      {isLoading && <ProgressBar />}
    </>
  );
};
