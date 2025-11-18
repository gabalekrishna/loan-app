"use client";
import { Box, Input, TextField, Typography, styled } from "@mui/material";

type InputFieldProps = {
    title: string;
    placeholder: string;
};

const InputField: React.FC<InputFieldProps> = ({title="Title", placeholder="placeholder"}) => {
  const StyledFormLabel = styled("label")(({ theme }) => ({
    fontFamily: "Open Sans, sans-serif",
    fontWeight: 500,
    fontSize: "14px",
    lineHeight: "16px",
    color: "#000",
  }));
  return (
    <Box
      sx={{ "& .MuiTextField-root": {width: "25ch", display: "flex",flexDirection: "column", gap: 0.5  } }}
    >
      <StyledFormLabel>{title}</StyledFormLabel>
      <TextField placeholder="Placeholder" />
    </Box>
  );
};

export default InputField;
