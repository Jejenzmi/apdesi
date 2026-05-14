"use client";

import React from "react";
import { Button } from "@heroui/react";
import { IconType } from "react-icons";

interface ButtonHighlightProps {
  title: string;
  icon?: IconType;
  fromColor?: string;
  toColor?: string;
  onClick?: () => void;
}

const ButtonHighlight: React.FC<ButtonHighlightProps> = ({
  title,
  icon: Icon,
  fromColor = "from-primary",
  toColor = "to-secondary",
  onClick,
}) => {
  return (
    <Button
      className={`w-fit bg-transparent border-2 border-transparent bg-clip-padding relative overflow-hidden
                 before:absolute before:inset-0 before:rounded-full before:p-[2px] before:bg-gradient-to-r
                 ${fromColor} ${toColor} before:-z-10
                 after:absolute after:inset-[2px] after:rounded-full after:bg-background after:-z-10
                 hover:before:opacity-80 transition-all flex items-center gap-2`}
      radius="full"
      variant="bordered"
      onClick={onClick}
    >
      <span>{title}</span>
      {Icon && <Icon size={16} />}
    </Button>
  );
};

export default ButtonHighlight;
