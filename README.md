Here's the complete `README.md` in one block — copy everything and paste it over your existing file:

````markdown
# ኖራ (nora)

Amharic-localized terminal string styling. Chalk, but in Amharic.

[![npm version](https://img.shields.io/npm/v/nora.svg)](https://www.npmjs.com/package/nora)
[![license](https://img.shields.io/npm/l/nora.svg)](LICENSE)

## አጠቃቀም (Usage)

```js
import nora, { ቀይ, ደማቅ } from "nora";

console.log(ቀይ("ሰላም ዓለም"));
console.log(ደማቅ("ጽሑፍ"));
console.log(nora.ቀይ.ደማቅ("ሰላም ዓለም"));
console.log(nora.red("english alias still works"));
```
````

## ቀለሞች (Colors)

| Amharic   | English | ANSI |
| --------- | ------- | ---- |
| ቀይ        | red     | 31   |
| አረንጓዴ     | green   | 32   |
| ቢጫ        | yellow  | 33   |
| ሰማያዊ      | blue    | 34   |
| ወይንጠጅ     | magenta | 35   |
| ሰማያዊአረንጓዴ | cyan    | 36   |
| ነጭ        | white   | 37   |
| ግራጫ       | gray    | 90   |
| ጥቁር       | black   | 30   |

## ቅርጾች (Styles)

| Amharic | English       | ANSI |
| ------- | ------------- | ---- |
| ደማቅ     | bold          | 1    |
| ደብዘዝ    | dim           | 2    |
| መስመር    | underline     | 4    |
| ሰያፍ     | italic        | 3    |
| ተገላቢጦሽ  | inverse       | 7    |
| የተሰረዘ   | strikethrough | 9    |

## Chaining

Styles can be chained in any order:

```js
nora.ቀይ.ደማቅ.መስመር("ሰላም");
nora.አረንጓዴ.ሰያፍ("ጽሑፍ");
```

## English aliases

Every Amharic method has an English alias for compatibility:

```js
nora.red("hello");
nora.bold("world");
nora.red.bold.underline("chained");
```

## Direct imports

```js
import { ቀይ, አረንጓዴ, ቢጫ, ደማቅ } from "nora";

console.log(ቀይ("ቀይ ጽሑፍ"));
console.log(ደማቅ("ደማቅ ጽሑፍ"));
```

## ፍቃድ (License)

MIT

```

Two notes:

- The badge URLs point to `nora` on npm — they'll show "not found" until you actually publish. That's fine; they'll resolve after `npm publish`.
- If you end up publishing under a scoped name like `@yourname/nora`, update the two badge URLs and the `import ... from "nora"` examples to match.
```
