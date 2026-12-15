````markdown
# ኖራ (nora)

Amharic-localized terminal string styling. Chalk, but in Amharic.

[![npm version](https://img.shields.io/npm/v/@mmehari/nora.svg)](https://www.npmjs.com/package/@mmehari/nora)
[![license](https://img.shields.io/npm/l/@mmehari/nora.svg)](LICENSE)

## አጠቃቀም (Usage)

```js
import nora, { ቀይ, ደማቅ } from "@mmehari/nora";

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
import { ቀይ, አረንጓዴ, ቢጫ, ደማቅ } from "@mmehari/nora";

console.log(ቀይ("ቀይ ጽሑፍ"));
console.log(ደማቅ("ደማቅ ጽሑፍ"));
```

## ፍቃድ (License)

MIT

````

## 4. Commit and push the rename

```bash
git add package.json README.md
git commit -m "scope package as @mmehari/nora"
git push
````

## 5. Dry run, then publish

```bash
npm pack --dry-run
npm publish --access public
```

`--access public` is required for scoped packages. You may be prompted for a 2FA code.

## 6. Verify

```bash
npm view @mmehari/nora
```

Then install-test in a scratch folder:

```bash
cd ..
mkdir nora-test && cd nora-test
npm init -y
npm install @mmehari/nora
```

`test.js`:

```js
import nora, { ቀይ } from "@mmehari/nora";
console.log(ቀይ("ሰላም ከnpm"));
console.log(nora.ቀይ.ደማቅ("it works"));
```

```bash
node test.js
```

---
