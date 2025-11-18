"use client";

import { Typography, styled } from "@mui/material";
import Image from "next/image";
import React, { useRef } from "react";

type uploadboxProps = {
  title: string;
  required?: boolean;
  acceptedTypes?: string[];
  maxSize?: number;
  onFileUpload?: (files: File[]) => void;
  multiple?: boolean;
};

const UploadBox: React.FC<uploadboxProps> = ({ title,
  required,
  acceptedTypes = ["image/png", "image/jpeg", "application/pdf"],
  maxSize = 5,
  onFilesChange,
  multiple = true }) => {
  const StyledFormLabel = styled("h3")(({ theme }) => ({
    fontFamily: "Open Sans, sans-serif",
    fontWeight: 600,
    fontSize: "16px",
    lineHeight: "16px",
    color: "#000",
  }));
  const [expand, setPExpand] = React.useState<boolean>(false);
  const [addedFiles, setAddedFiles] = React.useState<File[]>([]);
  const [isDragOver, setIsDragOver] = React.useState<boolean>(false);
  const fileInputRef = useRef(null);
  const validateFile = (file: File[]) => {
    return file.filter((file)=> {
      const validType = acceptedTypes.includes(file.type);
      const validSize = file.size / 1024 / 1024 <= maxSize;
      return validType && validSize;
    })
  }

  const addFiles = (file: File[]) => {
     const validFiles = validateFile(file);
     setAddedFiles((prev) => {
      const updated = [...prev, ...validFiles];
      onFilesChange?.(updated);
      return updated;
    });
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    console.log("drag over", e);
    e.preventDefault();
    setIsDragOver(true);
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);

    if (!e.dataTransfer) return;

    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  };

  const handleExpand = () => {
    setPExpand(!expand);
  };
  const handleFileDrop = (e:any) => {
    const files = Array.from(e.target.files || []);
    setAddedFiles((prev) => [...prev, ...files]);
  };
  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };
  const handleFileDelete = (index: number) => {
    const updatedFiles = addedFiles.filter((_, i) => i !== index);
    setAddedFiles(updatedFiles);
  }
  console.log("addedFiles", addedFiles);
  return (
    <div
      style={{
        border: "1px solid #DCDCDC",
        borderRadius: "10px",
        width: "600px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        margin: "10px",
      }}
    >
      <div
        style={{
          backgroundColor: "#FFF7EA",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 16px",
        }}
      >
        <StyledFormLabel>
          {title}{required ? "*" : ""}
        </StyledFormLabel>
        <span
          onClick={handleExpand}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            fontSize: "22px",
            color: "#D67A0A",
            border: "2px solid #D67A0A",
            cursor: "pointer",
          }}
        >
          {expand ? "-" : "+"}
        </span>
      </div>
      {expand && (
        <div
          style={{
            padding: "18px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              border: "2px dashed #C9C9C9",
              padding: "25px 40px",
              borderRadius: "10px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
              maxWidth: "420px",
              backgroundColor: isDragOver ? "#EEF7FF" : "transparent",
            }}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onDragLeave={() => setIsDragOver(false)}
          >
            <Image
              src="/images/Upload.png"
              alt="Upload Icon"
              width={50}
              height={50}
            />
            <div>
              <input
                type="file"
                id="fileInput"
                multiple={multiple}
                style={{ display: "none" }}
                onChange={(e) => handleFileDrop(e)}
                ref={fileInputRef}
              />
              <Typography variant="body1">
                Drag and drop your file here
              </Typography>
              <Typography variant="body2">
              Accepted: {acceptedTypes.join(", ")} | Up to {maxSize} MB
            </Typography>
              <button type="button" onClick={handleFileSelect}>
                Browse files
              </button>
            </div>
          </div>
          <div>
            {addedFiles.length > 0 && (
              <div>
                {addedFiles.map((file, index) => (
                  <div key={index} style={{ marginBottom: "10px" }}>
                    <Typography variant="body1">{file.name}</Typography>
                    <span onClick={()=>handleFileDelete(index)}>Delete File</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadBox;
