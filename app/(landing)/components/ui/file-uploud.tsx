"use client";

import { useRef, useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { FaFileImage, FaRegTrashAlt } from "react-icons/fa";

type FileUploadProps = {
    onFileSelect?: (file: File | null) => void;
};

const FileUpload = ({ onFileSelect }: FileUploadProps) => {
    const [file, setFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleFileChange = (selectedFile?: File) => {
        if (!selectedFile) return;

        setFile(selectedFile);
        onFileSelect?.(selectedFile);
    };

    const handleRemoveFile = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        setFile(null);
        onFileSelect?.(null);
    };

    return (
        <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
                e.preventDefault();
                handleFileChange(e.dataTransfer.files?.[0]);
            }}
            className="bg-primary-light flex flex-col justify-center items-center w-full py-6 border border-dashed border-primary"
        >
            <input
                type="file"
                className="hidden"
                ref={fileInputRef}
                accept="image/*"
                onChange={(e) => handleFileChange(e.target.files?.[0])}
            />

            {!file ? (
                <div className="text-center my-5">
                    <FiUploadCloud className="text-primary mx-auto" />
                    <p className="text-xs">Upload Your Payment Receipt here</p>
                </div>
            ) : (
                <div className="text-center">
                    <FaFileImage className="text-primary mx-auto" size={24}/>
                    <p className="text-sm text-primary">{file.name}</p>
                    <p className="text-sm text-gray-400">
                        {(file.size / 1024).toFixed(1)} KB
                    </p>
                    <button
                        onClick={handleRemoveFile}
                        className="flex gap-2 bg-primary/90 text-white mx-auto rounded mt-4 px-2 items-center"
                    >
                        <FaRegTrashAlt size={14} />
                        Remove File
                    </button>
                </div>
            )}
        </div>
    );
};

export default FileUpload;
