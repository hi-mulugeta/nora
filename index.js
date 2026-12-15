// ANSI escape codes
const CODES = {
  reset: [0, 0],
  bold: [1, 22],
  dim: [2, 22],
  italic: [3, 23],
  underline: [4, 24],
  inverse: [7, 27],
  strikethrough: [9, 29],
  black: [30, 39],
  red: [31, 39],
  green: [32, 39],
  yellow: [33, 39],
  blue: [34, 39],
  magenta: [35, 39],
  cyan: [36, 39],
  white: [37, 39],
  gray: [90, 39],
};

// Map Amharic method names to their CODES keys
const KEY_TO_CODE = {
  ቀይ: "red",
  አረንጓዴ: "green",
  ቢጫ: "yellow",
  ሰማያዊ: "blue",
  ወይንጠጅ: "magenta",
  ሰማያዊአረንጓዴ: "cyan",
  ነጭ: "white",
  ግራጫ: "gray",
  ጥቁር: "black",
  ደማቅ: "bold",
  ደብዘዝ: "dim",
  መስመር: "underline",
  ሰያፍ: "italic",
  ተገላቢጦሽ: "inverse",
  የተሰረዘ: "strikethrough",
};

function applyStyle(text, ...styles) {
  let open = "";
  let close = "";
  for (const style of styles) {
    const code = CODES[style];
    if (!code) continue;
    open += `\x1b[${code[0]}m`;
    close = `\x1b[${code[1]}m` + close;
  }
  return `${open}${text}${close}`;
}

// Amharic method names
const amharic = {
  ቀይ: "red",
  አረንጓዴ: "green",
  ቢጫ: "yellow",
  ሰማያዊ: "blue",
  ወይንጠጅ: "magenta",
  ሰማያዊአረንጓዴ: "cyan",
  ነጭ: "white",
  ግራጫ: "gray",
  ጥቁር: "black",
  ደማቅ: "bold",
  ደብዘዝ: "dim",
  መስመር: "underline",
  ሰያፍ: "italic",
  ተገላቢጦሽ: "inverse",
  የተሰረዘ: "strikethrough",
};

// English aliases for compatibility
const english = {
  red: "red",
  green: "green",
  yellow: "yellow",
  blue: "blue",
  magenta: "magenta",
  cyan: "cyan",
  white: "white",
  gray: "gray",
  black: "black",
  bold: "bold",
  dim: "dim",
  underline: "underline",
  italic: "italic",
  inverse: "inverse",
  strikethrough: "strikethrough",
};

// Chainable node: every node is a function that applies accumulated styles,
// and has getters for all style keys returning a new node with that style added.
function createChain(...styles) {
  const allKeys = { ...amharic, ...english };

  const node = (...args) => {
    if (args.length === 0) return node;
    return applyStyle(args[0], ...styles);
  };

  for (const key of Object.keys(allKeys)) {
    const codeKey = allKeys[key];
    Object.defineProperty(node, key, {
      get() {
        return createChain(...styles, codeKey);
      },
      enumerable: true,
    });
  }

  return node;
}

const nora = createChain();

// Direct-call exports
export const ቀይ = (t) => applyStyle(t, "red");
export const አረንጓዴ = (t) => applyStyle(t, "green");
export const ቢጫ = (t) => applyStyle(t, "yellow");
export const ሰማያዊ = (t) => applyStyle(t, "blue");
export const ወይንጠጅ = (t) => applyStyle(t, "magenta");
export const ሰማያዊአረንጓዴ = (t) => applyStyle(t, "cyan");
export const ነጭ = (t) => applyStyle(t, "white");
export const ግራጫ = (t) => applyStyle(t, "gray");
export const ጥቁር = (t) => applyStyle(t, "black");
export const ደማቅ = (t) => applyStyle(t, "bold");
export const ደብዘዝ = (t) => applyStyle(t, "dim");
export const መስመር = (t) => applyStyle(t, "underline");
export const ሰያፍ = (t) => applyStyle(t, "italic");
export const ተገላቢጦሽ = (t) => applyStyle(t, "inverse");
export const የተሰረዘ = (t) => applyStyle(t, "strikethrough");

export const red = (t) => applyStyle(t, "red");
export const green = (t) => applyStyle(t, "green");
export const yellow = (t) => applyStyle(t, "yellow");
export const blue = (t) => applyStyle(t, "blue");
export const bold = (t) => applyStyle(t, "bold");

export default nora;
