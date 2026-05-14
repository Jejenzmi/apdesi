// components/HerouiControls.tsx
"use client";

import type { ComponentProps } from "react";

import React from "react";
import {
  Pagination as HeraPagination,
  Select as HeraSelect,
  SelectItem as HeraSelectItem,
} from "@heroui/react";

/*
  Wrapper ringan yang hanya men-forward semua props dan ref.
  Tujuannya: supaya kamu bisa import { Pagination, Select, SelectItem } dari
  "@/components/HerouiControls" bahkan di Server Components.
*/

// Pagination
export type PaginationProps = ComponentProps<typeof HeraPagination>;
export const Pagination = React.forwardRef<any, PaginationProps>(
  (props, ref) => {
    return <HeraPagination ref={ref as any} {...props} />;
  },
);
Pagination.displayName = "Pagination";

// Select
export type SelectProps = ComponentProps<typeof HeraSelect>;
export const Select = React.forwardRef<any, SelectProps>((props, ref) => {
  return <HeraSelect ref={ref as any} {...props} />;
});
Select.displayName = "Select";

// SelectItem (biasanya stateless, langsung re-export)
export type SelectItemProps = ComponentProps<typeof HeraSelectItem>;
export const SelectItem = (props: SelectItemProps) => {
  return <HeraSelectItem {...props} />;
};
SelectItem.displayName = "SelectItem";
