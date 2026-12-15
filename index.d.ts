export function ቀይ(text: string): string;
export function አረንጓዴ(text: string): string;
export function ቢጫ(text: string): string;
export function ሰማያዊ(text: string): string;
export function ወይንጠጅ(text: string): string;
export function ሰማያዊአረንጓዴ(text: string): string;
export function ነጭ(text: string): string;
export function ግራጫ(text: string): string;
export function ጥቁር(text: string): string;
export function ደማቅ(text: string): string;
export function ደብዘዝ(text: string): string;
export function መስመር(text: string): string;
export function ሰያፍ(text: string): string;
export function ተገላቢጦሽ(text: string): string;
export function የተሰረዘ(text: string): string;

export function red(text: string): string;
export function green(text: string): string;
export function yellow(text: string): string;
export function blue(text: string): string;
export function bold(text: string): string;

declare const nora: {
  ቀይ: typeof ቀይ;
  አረንጓዴ: typeof አረንጓዴ;
  ቢጫ: typeof ቢጫ;
  ሰማያዊ: typeof ሰማያዊ;
  ደማቅ: typeof ደማቅ;
  ደብዘዝ: typeof ደብዘዝ;
  [key: string]: any;
};

export default nora;
