import { styled } from "@mui/material";
import React, { ReactNode } from "react";

interface StyledButtonProps {
    children: ReactNode
    onClick: ()=> void
}

// styled() no escopo do módulo (antes ficava dentro do componente, sendo
// recriado a cada render). Renomeado para Root apenas para não colidir com o
// nome do componente exportado.
const Root = styled("button")(({theme}) => ({
    backgroundColor: "transparent",
    border: `1px solid ${theme.palette.primary.contrastText}`,
    borderRadius: "3px",
    // Era "5 px 15px": o espaço em "5 px" invalida a declaração e o navegador
    // descartava o padding inteiro.
    padding: "8px 16px",
    // Era 150%, o que fazia o botão ultrapassar em 50% a célula do grid.
    width: "auto",
    font: "inherit",
    fontSize: "0.875rem",
    lineHeight: 1.4,
    whiteSpace: "nowrap",
    color: theme.palette.primary.contrastText,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    cursor: "pointer",
    '&:hover': {
      backgroundColor: theme.palette.secondary.dark,
    }
}));

const StyledButton: React.FC<StyledButtonProps>= ({ children, onClick }) => {
    return (
      <>
        <Root onClick={onClick}>{children}</Root>
      </>
    )
  }

  export default StyledButton

