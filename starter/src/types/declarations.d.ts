// src/types/declarations.d.ts
declare module "*.css";
declare module "*.svg";
declare module "*.png";
declare module "*.css" {
  const content: { [className: string]: string };
  export default content;
}