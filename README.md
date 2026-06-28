# custom-ck-editor-package

> A feature-rich CKEditor 5 React component with built-in math editor, chemistry editor, question preview, and special character support — powered by [MathLive](https://cortexjs.io/mathlive/).

[![npm version](https://img.shields.io/npm/v/custom-ck-editor-package)](https://www.npmjs.com/package/custom-ck-editor-package)
[![license](https://img.shields.io/npm/l/custom-ck-editor-package)](./LICENSE)
[![peer: react](https://img.shields.io/npm/dependency-version/custom-ck-editor-package/peer/react)](https://reactjs.org)

---

## ✨ Features

- 📐 **Math editor** — MathLive-powered inline math widget with a full symbol toolbar (roots, operators, Greek letters, arrows, and more)
- 🧪 **Chemistry editor** — Chemical notation support for formulae and equations
- 👁️ **Question preview** — Live preview modal that renders math and chemistry tokens inline
- 🔣 **Special character modal** — Browse and insert Unicode characters
- 🔁 **Controlled & uncontrolled** — Works with or without a `value` prop

---

## 📦 Installation

```bash
npm install custom-ck-editor-package
```

This package requires the following **peer dependencies**. Install them alongside:

```bash
npm install react react-dom ckeditor5 @ckeditor/ckeditor5-react mathlive
```

---

## 🚀 Quick Start

### 1. Import the CSS (required)

In your app entry point (e.g. `main.jsx`, `App.jsx`, or a global CSS file):

```js
import 'custom-ck-editor-package/dist/custom-ck-editor-package.css';
```

> **Note:** CKEditor also requires its own stylesheet. Import it once in your app:
> ```js
> import 'ckeditor5/ckeditor5.css';
> ```

### 2. Use the component

```jsx
import { CustomCkEditorPackage } from 'custom-ck-editor-package';

function App() {
  return (
    <CustomCkEditorPackage
      title="Write your question"
      previewButtonLabel="Preview Question"
      previewTone="light"
      onChange={(html) => console.log(html)}
    />
  );
}
```

---

## 📖 Usage Examples

### Controlled mode

```jsx
import { useState } from 'react';
import { CustomCkEditorPackage } from 'custom-ck-editor-package';

function App() {
  const [content, setContent] = useState('');

  return (
    <CustomCkEditorPackage
      value={content}
      onChange={setContent}
      title="Question Editor"
    />
  );
}
```

### Use individual components

```jsx
import { CkEditor, QuestionPreview } from 'custom-ck-editor-package';

// Just the editor
<CkEditor value={html} onChange={setHtml} />

// Just the preview renderer
<QuestionPreview value={html} tone="light" />
```

---

## 🔧 API Reference

### `<CustomCkEditorPackage />`

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | — | Controlled HTML value |
| `defaultValue` | `string` | `""` | Initial value (uncontrolled mode) |
| `onChange` | `(html: string) => void` | — | Called whenever editor content changes |
| `title` | `string` | `"Custom CK Editor"` | Label shown above the editor |
| `previewButtonLabel` | `string` | `"Show Preview"` | Preview toggle button text |
| `previewTone` | `"light" \| "dark"` | `"light"` | Preview panel colour theme |
| `className` | `string` | `""` | Extra CSS class on the root element |

### `<QuestionPreview />`

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | `""` | HTML content to render (with math tokens) |
| `tone` | `"light" \| "dark"` | `"dark"` | Colour theme for rendered math |
| `className` | `string` | `""` | Extra CSS class |

### `<CkEditor />`

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | `""` | Controlled HTML value |
| `onChange` | `(html: string) => void` | — | Called on content change |
| `className` | `string` | `""` | Extra CSS class |

---

## 🧩 Peer Dependencies

| Package | Required Version |
|---|---|
| `react` | `^18` or `^19` |
| `react-dom` | `^18` or `^19` |
| `ckeditor5` | `^44 – ^48` |
| `@ckeditor/ckeditor5-react` | `^9 – ^11` |
| `mathlive` | `>=0.100.0` |

---

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Start dev server (for local testing)
npm run dev

# Build the library
npm run build
```

---

## 📄 License

[MIT](./LICENSE) © 2026 Athif
