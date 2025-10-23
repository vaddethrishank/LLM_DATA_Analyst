
import React, { useRef } from 'react';

interface FileUploadProps {
  onFileChange: (file: File) => void;
  file: File | null;
}

const UploadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M12 15v-6" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12l-3-3-3 3" />
  </svg>
);

export const FileUpload: React.FC<FileUploadProps> = ({ onFileChange, file }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onFileChange(event.target.files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };
  
  return (
    <div
      onClick={handleClick}
      className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 h-full"
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept=".csv"
        className="hidden"
      />
      <UploadIcon />
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        <span className="font-semibold text-blue-500 dark:text-blue-400">Click to upload</span> or drag and drop
      </p>
      <p className="text-xs text-gray-500 dark:text-gray-400">CSV files only</p>
      {file && (
        <p className="mt-2 text-sm font-medium text-green-600 dark:text-green-400">
          Selected: {file.name}
        </p>
      )}
    </div>
  );
};
