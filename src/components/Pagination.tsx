import React from "react";
import { Icon } from "./Icon";

// --- Pagination Result Per Page ---
export interface PaginationResultPerPageProps {
  value: number;
  onChange?: (value: number) => void;
  options?: number[];
}

export function PaginationResultPerPage({
  value,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  onChange,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options = [10, 20, 50, 100],
}: PaginationResultPerPageProps) {
  // Prevent TS 'unused var' error during compilation before logic is wired
  void onChange;
  void options;
  return (
    <div className="bg-brg-white border border-brg-black-200 cursor-pointer flex gap-2 items-center justify-center px-3 py-2 rounded-lg hover:bg-brg-black-20 transition-colors">
      <span className="text-brg-black-800 text-body-sm font-normal">
        {value}
      </span>
      <Icon
        name="chevron-down"
        className="w-[8px] h-[9px] text-brg-black-600"
      />
    </div>
  );
}

// --- Pagination Control ---
export interface PaginationControlProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  iconName: string;
}

export function PaginationControl({
  iconName,
  disabled,
  ...props
}: PaginationControlProps) {
  return (
    <button
      disabled={disabled}
      className={`
        bg-brg-white flex h-[36px] min-w-[36px] items-center justify-center px-3 py-2 rounded-lg
        transition-colors
        ${disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-brg-black-50 cursor-pointer"}
      `}
      {...props}
    >
      <Icon name={iconName} className="w-3 h-3 text-brg-black-600" />
    </button>
  );
}

// --- Main Pagination Wrapper ---
export interface PaginationProps {
  currentPage: number;
  totalResults: number;
  resultsPerPage: number;
  onPageChange?: (page: number) => void;
  onResultsPerPageChange?: (value: number) => void;
  className?: string;
}

export default function Pagination({
  currentPage = 1,
  totalResults = 0,
  resultsPerPage = 50,
  onPageChange,
  onResultsPerPageChange,
  className = "",
}: PaginationProps) {
  const totalPages = Math.ceil(totalResults / resultsPerPage);
  const startResult = Math.min(
    (currentPage - 1) * resultsPerPage + 1,
    totalResults,
  );
  const endResult = Math.min(currentPage * resultsPerPage, totalResults);

  return (
    <div className={`flex items-center justify-between w-full ${className}`}>
      {/* Left side: Results per page & Info */}
      <div className="flex gap-6 items-center">
        <div className="flex gap-2 items-center">
          <span className="text-brg-black-800 text-body-sm">
            Result per page
          </span>
          <PaginationResultPerPage
            value={resultsPerPage}
            onChange={onResultsPerPageChange}
          />
        </div>
        <span className="text-brg-black-800 text-body-sm">
          {totalResults > 0
            ? `${startResult}-${endResult} of ${totalResults.toLocaleString()}`
            : "0 results"}
        </span>
      </div>

      {/* Right side: Controls */}
      <div className="flex gap-1 items-center">
        <PaginationControl
          iconName="chevron-double-left"
          disabled={currentPage === 1 || totalResults === 0}
          onClick={() => onPageChange?.(1)}
          aria-label="First page"
        />
        <PaginationControl
          iconName="chevron-left"
          disabled={currentPage === 1 || totalResults === 0}
          onClick={() => onPageChange?.(currentPage - 1)}
          aria-label="Previous page"
        />

        {/* Note: Standard pagination often has page numbers here. The design only shows arrows. */}
        <span className="mx-2 text-brg-black-800 text-body-sm font-medium">
          Page {currentPage} of {totalPages || 1}
        </span>

        <PaginationControl
          iconName="chevron-right"
          disabled={currentPage === totalPages || totalResults === 0}
          onClick={() => onPageChange?.(currentPage + 1)}
          aria-label="Next page"
        />
        <PaginationControl
          iconName="chevron-double-right"
          disabled={currentPage === totalPages || totalResults === 0}
          onClick={() => onPageChange?.(totalPages)}
          aria-label="Last page"
        />
      </div>
    </div>
  );
}
