# 🧮 Interactive React Calculator

A clean, pastel-themed interactive calculator built with **React** and **Vite**. Designed with modular components, clear state management via React `useState` hooks, and pure arithmetic logic without `eval()`.
🔗 Live demo:https://janahavikhanvilkar.github.io/React_calculator/
---

## ✨ Features

- 🖥️ **Two-Line Display**: Top history line shows the active expression or completed calculation (e.g., `45 + 5 =`), while the bottom main display shows the current input or result.
- ✍️ **Overwrite After `=`**: Typing a digit right after a result (e.g., `45 + 5 = 50`, then `2`) starts a fresh number (`2`) instead of appending (`502`).
- ➕ **Continue With Operator**: Pressing an operator right after `=` (e.g., `45 + 5 = 50`, then `+ 10 =`) continues calculating from `50` to give `60`.
- 🔗 **Chained Operations**: Pressing a new operator before `=` (e.g., `45 + 5 +`) evaluates `50` immediately and displays `50 +` on the history line.
- 🔢 **Decimals & Controls**:
  - 🚫 Prevents multiple decimal points inside a single number.
  - 🧹 `C` resets the calculator back to `0`.
  - ⌫ `DEL` deletes the last entered digit, or deletes the pending operator if pressed right after choosing an operator.
- 🛡️ **Division by Zero Handling**: Dividing by `0` displays `Cannot divide by 0` cleanly without crashing, and recovers smoothly when you press `C` or a new digit.
- 🎨 **Pastel UI Styling**: Built using pure CSS (no external UI frameworks, CSS variables, pseudo-selectors, or attribute selectors) with a sky-blue, blush-pink, and lilac-purple palette.

---

## 📁 Project Structure

```text
├── 📄 index.html
├── 📦 package.json
├── 🙈 .gitignore
├── 📘 README.md
└── 📂 src/
    ├── 🚀 main.jsx
    ├── 🎨 index.css
    ├── 🧠 App.jsx
    ├── 💅 App.css
    ├── 📂 utils/
    │   └── ⚙️ calculator.js
    └── 📂 components/
        ├── 🖥️ Display.jsx
        ├── 🎨 Display.css
        ├── ⌨️ Keypad.jsx
        ├── 🎨 Keypad.css
        ├── 🔘 Button.jsx
        └── 🎨 Button.css
```

---

## 🧩 Component Responsibilities

| File | Responsibility |
| --- | --- |
| 🧠 `src/App.jsx` | Holds calculator state (`useState`) and event handlers; passes props to `Display` and `Keypad`. |
| 🖥️ `src/components/Display.jsx` | Receives `history` and `value` props and renders the two-line calculator screen. |
| ⌨️ `src/components/Keypad.jsx` | Renders the 4-column button grid using `Button` and forwards click handlers. |
| 🔘 `src/components/Button.jsx` | Reusable button component accepting `label`, `extraClass`, and `onClick` props. |
| ⚙️ `src/utils/calculator.js` | Exports pure `computeResult(numStr1, numStr2, op)` using `if`/`else if` statements. |

---

## 🚀 Getting Started

1. **📥 Install dependencies**:
   ```bash
   npm install
   ```
   *(In Windows PowerShell, use `npm.cmd install` if `npm.ps1` is blocked by execution policy.)*

2. **▶️ Start the development server**:
   ```bash
   npm run dev
   ```
   *(Or `npm.cmd run dev` in PowerShell.)*

3. **🌐 Open in browser**:
   Visit the local URL printed in the terminal (default `http://localhost:5173/`).

4. **🏗️ Build for production**:
   ```bash
   npm run build
   ```

---

## 🛠️ Tech Stack

- ⚛️ React 19
- ⚡ Vite 8
- 🎨 Plain CSS3
