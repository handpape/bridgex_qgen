import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent" | "neutral";
  fullWidth?: boolean;
  icon?: string;
  size?: "lg" | "md" | "sm" | "xs";
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  fullWidth = false,
  className = "",
  icon,
  size,
  ...props
}) => {
  const baseClass = "btn";
  
  const variants = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    accent: "btn-accent",
    neutral: "btn-neutral",
    outline: "btn-outline",
    ghost: "btn-ghost"
  };

  const sizes = {
    lg: "btn-lg",
    md: "",
    sm: "btn-sm",
    xs: "btn-xs"
  };

  const widthClass = fullWidth ? "btn-block" : "";
  const sizeClass = size ? sizes[size] : "";

  return (
    <button
      className={`${baseClass} ${variants[variant]} ${sizeClass} ${widthClass} ${className}`}
      {...props}
    >
      {icon && <span className="material-symbols-outlined text-xl">{icon}</span>}
      {children}
    </button>
  );
};