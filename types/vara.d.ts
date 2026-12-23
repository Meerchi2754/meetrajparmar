declare module "vara" {
  export type VaraText = {
    text: string;
    fontSize?: number;
    strokeWidth?: number;
    color?: string;
    duration?: number;
  };

  export interface VaraInstance {
    animationEnd(callback: () => void): void;
  }

  export type VaraConstructor = new (
    selector: string,
    fontUrl: string,
    texts: VaraText[],
    options?: { textAlign?: "left" | "center" | "right"; breakWord?: boolean }
  ) => VaraInstance;

  const Vara: VaraConstructor;
  export default Vara;
}
