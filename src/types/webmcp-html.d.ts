import "react";

declare module "react" {
  interface FormHTMLAttributes<_T extends HTMLElement = HTMLElement> {
    toolname?: string;
    tooldescription?: string;
    toolautosubmit?: boolean | string;
  }

  interface InputHTMLAttributes<_T extends HTMLElement = HTMLElement> {
    toolparamdescription?: string;
  }

  interface TextareaHTMLAttributes<_T extends HTMLElement = HTMLElement> {
    toolparamdescription?: string;
  }

  interface SelectHTMLAttributes<_T extends HTMLElement = HTMLElement> {
    toolparamdescription?: string;
  }
}
