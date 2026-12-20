"use client";

import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

/* =====================================
   QUOTE DIALOG
===================================== */

export const QuoteWrapper = styled(Dialog)(() => ({
  "& .MuiDialog-paper": {
    width: "100%",
    maxWidth: "520px",
    margin: "16px",

    padding: "30px",
    borderRadius: "24px",

    backgroundColor: "#121229",
    border: "1px solid #393068",

    color: "#ffffff",
    boxSizing: "border-box",
  },

  "& .MuiDialogContent-root": {
    padding: 0,
  },

  "& .MuiInputLabel-root": {
    color: "#c7c8d9",
  },

  "& .MuiInputBase-root": {
    color: "#ffffff",
    backgroundColor: "#1b1b38",
    borderRadius: "10px",
  },

  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "#393068",
  },

  "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#754bfa",
  },

  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#a43df5",
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "#a78bfa",
  },

  "& .MuiFormHelperText-root": {
    color: "#c7c8d9",
  },

  "& .MuiCheckbox-root": {
    color: "#a78bfa",
  },

  "& .MuiCheckbox-root.Mui-checked": {
    color: "#a43df5",
  },

  "& .MuiFormControlLabel-label": {
    color: "#e0dff0",
    fontSize: "14px",
  },
}));

/* =====================================
   FORM CONTAINER
===================================== */

export const QuoteForm = styled("form")(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
}));

/* =====================================
   QUOTE TITLE
===================================== */

export const QuoteTitle = styled(Typography)(() => ({
  fontSize: "28px",
  fontWeight: 800,
  color: "#ffffff",
  marginBottom: "8px",
}));

/* =====================================
   QUOTE DESCRIPTION
===================================== */

export const QuoteDescription = styled(Typography)(() => ({
  fontSize: "14px",
  color: "#c7c8d9",
  lineHeight: 1.7,
  marginBottom: "20px",
}));

/* =====================================
   SECTION LABEL
===================================== */

export const QuoteLabel = styled(Typography)(() => ({
  fontSize: "16px",
  fontWeight: 600,
  color: "#ffffff",
  marginBottom: "8px",
}));

/* =====================================
   GRADIENT BUTTON
===================================== */

export const SubmitButton = styled(Button)(() => ({
  width: "100%",
  padding: "13px 20px",

  background: "var(--gradient-primary)",
  color: "#ffffff",

  borderRadius: "50px",
  fontSize: "16px",
  fontWeight: 700,
  textTransform: "none",

  "&:hover": {
    background: "var(--gradient-primary)",
    boxShadow: "0 8px 25px rgba(124,58,237,0.3)",
  },

  "&.Mui-disabled": {
    background: "#45415f",
    color: "#c7c8d9",
  },
}));

/* =====================================
   SUCCESS MESSAGE
===================================== */

export const SuccessContainer = styled(Box)(() => ({
  textAlign: "center",
  padding: "35px 10px",
}));

export const SuccessTitle = styled(Typography)(() => ({
  fontSize: "25px",
  fontWeight: 800,
  color: "#ffffff",
  marginBottom: "15px",
}));

export const SuccessDescription = styled(Typography)(() => ({
  fontSize: "15px",
  color: "#c7c8d9",
  lineHeight: 1.7,
}));