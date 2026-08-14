import { styled } from "@mui/material";
import React, { ReactNode } from "react";

interface StyledButtonProps {
  children: ReactNode;
  onClick: () => void;
  "aria-label"?: string;
}

const Root = styled("button")(({ theme }) => ({
  backgroundColor: "transparent",
  border: `1px solid ${theme.palette.primary.contrastText}`,
  borderRadius: "3px",
  padding: "10px 16px",
  width: "100%",
  height: "100%",
  minHeight: "46px",
  font: "inherit",
  fontSize: "0.9rem",
  whiteSpace: "nowrap",
  color: theme.palette.primary.contrastText,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  cursor: "pointer",
  transition: "background-color 0.2s ease, border-color 0.2s ease",
  "&:hover": {
    backgroundColor: theme.palette.secondary.main,
    borderColor: theme.palette.secondary.main,
  },
  "&:focus-visible": {
    outline: `2px solid ${theme.palette.secondary.main}`,
    outlineOffset: "2px",
  },
}));

const StyledButton: React.FC<StyledButtonProps> = ({ children, onClick, ...rest }) => {
  return (
    <Root type="button" onClick={onClick} {...rest}>
      {children}
    </Root>
  );
};

export default StyledButton;
