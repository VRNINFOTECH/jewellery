import React from "react";
import styled from "styled-components";

/**
 * UIButton - reusable UI button
 * Props:
 * - children
 * - onClick
 * - variant: 'solid' | 'ghost' (not required, kept simple)
 * - className (optional)
 */
export default function UIButton({ children, onClick, className = "" }) {
  return (
    <StyledWrapper className={className}>
      <button type="button" onClick={onClick} className="ui-btn">
        {children}
      </button>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .ui-btn {
    padding: 0.9em 1.6em;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 2px;
    font-weight: 600;
    color: #000;
    background-color: #fff;
    border: none;
    border-radius: 45px;
    box-shadow: 0px 8px 15px rgba(0, 0, 0, 0.1);
    transition: all 0.25s cubic-bezier(.2,.9,.2,1);
    cursor: pointer;
    outline: none;
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
  }

  .ui-btn:hover {
    background-color: #23c483;
    box-shadow: 0px 15px 20px rgba(46, 229, 157, 0.18);
    color: #fff;
    transform: translateY(-6px);
  }

  .ui-btn:active {
    transform: translateY(-1px);
  }

  /* small variant */
  &.small .ui-btn {
    padding: 0.6em 1rem;
    letter-spacing: 1.5px;
    font-size: 11px;
    border-radius: 36px;
  }

  /* ghost style for neutral look */
  &.ghost .ui-btn {
    background: transparent;
    box-shadow: none;
    border: 1px solid #e6e6e6;
    color: #111827;
  }

  &.ghost .ui-btn:hover {
    background-color: #23c483;
    color: #fff;
  }
`;
