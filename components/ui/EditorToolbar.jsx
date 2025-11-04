import React, { useState, useCallback } from "react";
import {
  Bold,
  Italic,
  Underline as LucideUnderline,
  Strikethrough,
  Highlighter,
  Link as LucideLink,
  Image as LucideImage,
  Youtube as LucideYoutube,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Table as LucideTable,
  Minus,
  CheckSquare,
  Palette,
  Type,
  Code as LucideCode,
  Undo,
  Redo,
  Eraser,
  Quote,
  Terminal,
} from "lucide-react";

const EditorToolbar = ({ editor }) => {
  const [selectedFont, setSelectedFont] = useState("Inter");
  const [selectedColor, setSelectedColor] = useState("#000000");

  const fontOptions = [
    "Inter",
    "Arial",
    "Georgia",
    "Times New Roman",
    "Helvetica",
    "Courier New",
    "Verdana",
    "Roboto",
    "Open Sans",
    "Lato",
    "Montserrat",
    "Lora",
  ];

  const codeLanguages = [
    { value: "javascript", label: "JavaScript" },
    { value: "typescript", label: "TypeScript" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "cpp", label: "C++" },
    { value: "c", label: "C" },
    { value: "csharp", label: "C#" },
    { value: "php", label: "PHP" },
    { value: "ruby", label: "Ruby" },
    { value: "go", label: "Go" },
    { value: "rust", label: "Rust" },
    { value: "html", label: "HTML" },
    { value: "css", label: "CSS" },
    { value: "sql", label: "SQL" },
    { value: "json", label: "JSON" },
    { value: "xml", label: "XML" },
    { value: "yaml", label: "YAML" },
    { value: "markdown", label: "Markdown" },
    { value: "bash", label: "Bash" },
    { value: "powershell", label: "PowerShell" },
  ];

  const setLink = () => {
    const previousUrl = editor?.getAttributes("link").href;
    const url = window.prompt("URL", previousUrl);
    if (url === null) return;
    if (url === "") {
      editor?.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor
      ?.chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url })
      .run();
  };

  const addImage = () => {
    const url = window.prompt("Image URL");
    if (url) editor?.chain().focus().setImage({ src: url }).run();
  };

  const addYoutube = () => {
    const url = window.prompt("YouTube URL");
    if (url) editor?.chain().focus().setYoutubeVideo({ src: url }).run();
  };

  const addTable = () => {
    editor
      ?.chain()
      .focus()
      .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
      .run();
  };

  const addCodeBlock = () => {
    editor?.chain().focus().toggleCodeBlock().run();
  };

  const setCodeBlockLanguage = (language) => {
    editor?.chain().focus().updateAttributes("codeBlock", { language }).run();
  };

  const clearFormatting = useCallback(() => {
    editor?.chain().focus().unsetAllMarks().clearNodes().run();
  }, [editor]);

  const getSelectedBlockType = () => {
    if (editor?.isActive("heading", { level: 1 })) return "h1";
    if (editor?.isActive("heading", { level: 2 })) return "h2";
    if (editor?.isActive("heading", { level: 3 })) return "h3";
    if (editor?.isActive("heading", { level: 4 })) return "h4";
    if (editor?.isActive("heading", { level: 5 })) return "h5";
    if (editor?.isActive("heading", { level: 6 })) return "h6";
    if (editor?.isActive("codeBlock")) return "codeBlock";
    return "paragraph";
  };

  const handleBlockTypeChange = (e) => {
    const type = e.target.value;
    if (type === "paragraph") {
      editor?.chain().focus().setParagraph().run();
    } else if (type.startsWith("h")) {
      const level = parseInt(type.substring(1));
      editor?.chain().focus().toggleHeading({ level }).run();
    } else if (type === "codeBlock") {
      editor?.chain().focus().toggleCodeBlock().run();
    }
  };

  const handleFontChange = (e) => {
    const font = e.target.value;
    setSelectedFont(font);
    editor?.chain().focus().setFontFamily(font).run();
  };

  const handleColorChange = (e) => {
    const color = e.target.value;
    setSelectedColor(color);
    editor?.chain().focus().setColor(color).run();
  };

  return (
    <div className="border border-gray-300 rounded-t-lg bg-gray-50 p-4 sticky top-0 z-10">
      <div className="flex flex-wrap items-center gap-2">
        {/* Undo/Redo */}
        <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
          <button
            onClick={() => editor?.chain().focus().undo().run()}
            className="p-2 rounded hover:bg-gray-200 transition-colors duration-150"
            title="Undo (Ctrl+Z)"
            disabled={!editor?.can().undo()}
          >
            <Undo className="w-4 h-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().redo().run()}
            className="p-2 rounded hover:bg-gray-200 transition-colors duration-150"
            title="Redo (Ctrl+Y)"
            disabled={!editor?.can().redo()}
          >
            <Redo className="w-4 h-4" />
          </button>
        </div>

        {/* Text Formatting */}
        <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
          <button
            onClick={() => editor?.chain().focus().toggleBold().run()}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive("bold") ? "bg-blue-100 text-blue-700" : ""
            }`}
            title="Bold (Ctrl+B)"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleItalic().run()}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive("italic") ? "bg-blue-100 text-blue-700" : ""
            }`}
            title="Italic (Ctrl+I)"
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleUnderline().run()}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive("underline") ? "bg-blue-100 text-blue-700" : ""
            }`}
            title="Underline (Ctrl+U)"
          >
            <LucideUnderline className="w-4 h-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleStrike().run()}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive("strike") ? "bg-blue-100 text-blue-700" : ""
            }`}
            title="Strikethrough"
          >
            <Strikethrough className="w-4 h-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleHighlight().run()}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive("highlight") ? "bg-blue-100 text-blue-700" : ""
            }`}
            title="Highlight"
          >
            <Highlighter className="w-4 h-4" />
          </button>
        </div>

        {/* Font Family */}
        <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
          <select
            value={selectedFont}
            onChange={handleFontChange}
            className="text-sm border border-gray-300 rounded px-2 py-1 bg-white hover:border-blue-400 transition-colors duration-150"
            title="Font Family"
          >
            {fontOptions.map((font) => (
              <option key={font} value={font} style={{ fontFamily: font }}>
                {font}
              </option>
            ))}
          </select>
        </div>

        {/* Text Color */}
        <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
          <Palette className="w-4 h-4 text-gray-600" />
          <input
            type="color"
            value={selectedColor}
            onChange={handleColorChange}
            className="w-6 h-6 border border-gray-300 rounded cursor-pointer"
            title="Text Color"
          />
        </div>

        {/* Block Type */}
        <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
          <Type className="w-4 h-4 text-gray-600" />
          <select
            value={getSelectedBlockType()}
            onChange={handleBlockTypeChange}
            className="text-sm border border-gray-300 rounded px-2 py-1 bg-white hover:border-blue-400 transition-colors duration-150"
            title="Change Block Type"
          >
            <option value="paragraph">Paragraph</option>
            <option value="h1">Heading 1</option>
            <option value="h2">Heading 2</option>
            <option value="h3">Heading 3</option>
            <option value="h4">Heading 4</option>
            <option value="h5">Heading 5</option>
            <option value="h6">Heading 6</option>
            <option value="codeBlock">Code Block</option>
          </select>
        </div>

        {/* Lists and Structure */}
        <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
          <button
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive("bulletList") ? "bg-blue-100 text-blue-700" : ""
            }`}
            title="Bullet List"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive("orderedList") ? "bg-blue-100 text-blue-700" : ""
            }`}
            title="Numbered List"
          >
            <ListOrdered className="w-4 h-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleTaskList().run()}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive("taskList") ? "bg-blue-100 text-blue-700" : ""
            }`}
            title="Task List"
          >
            <CheckSquare className="w-4 h-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleBlockquote().run()}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive("blockquote") ? "bg-blue-100 text-blue-700" : ""
            }`}
            title="Quote"
          >
            <Quote className="w-4 h-4" />
          </button>
        </div>

        {/* Text Alignment */}
        <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
          <button
            onClick={() => editor?.chain().focus().setTextAlign("left").run()}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive({ textAlign: "left" })
                ? "bg-blue-100 text-blue-700"
                : ""
            }`}
            title="Align Left"
          >
            <AlignLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().setTextAlign("center").run()}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive({ textAlign: "center" })
                ? "bg-blue-100 text-blue-700"
                : ""
            }`}
            title="Align Center"
          >
            <AlignCenter className="w-4 h-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().setTextAlign("right").run()}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive({ textAlign: "right" })
                ? "bg-blue-100 text-blue-700"
                : ""
            }`}
            title="Align Right"
          >
            <AlignRight className="w-4 h-4" />
          </button>
          <button
            onClick={() =>
              editor?.chain().focus().setTextAlign("justify").run()
            }
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive({ textAlign: "justify" })
                ? "bg-blue-100 text-blue-700"
                : ""
            }`}
            title="Justify"
          >
            <AlignJustify className="w-4 h-4" />
          </button>
        </div>

        {/* Insert Elements */}
        <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
          <button
            onClick={setLink}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive("link") ? "bg-blue-100 text-blue-700" : ""
            }`}
            title="Insert Link"
          >
            <LucideLink className="w-4 h-4" />
          </button>
          <button
            onClick={addImage}
            className="p-2 rounded hover:bg-gray-200 transition-colors duration-150"
            title="Insert Image"
          >
            <LucideImage className="w-4 h-4" />
          </button>
          <button
            onClick={addYoutube}
            className="p-2 rounded hover:bg-gray-200 transition-colors duration-150"
            title="Insert YouTube Video"
          >
            <LucideYoutube className="w-4 h-4" />
          </button>
          <button
            onClick={addTable}
            className="p-2 rounded hover:bg-gray-200 transition-colors duration-150"
            title="Insert Table"
          >
            <LucideTable className="w-4 h-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().setHorizontalRule().run()}
            className="p-2 rounded hover:bg-gray-200 transition-colors duration-150"
            title="Insert Horizontal Rule"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>

        {/* Code */}
        <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
          <button
            onClick={() => editor?.chain().focus().toggleCode().run()}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive("code") ? "bg-blue-100 text-blue-700" : ""
            }`}
            title="Inline Code"
          >
            <LucideCode className="w-4 h-4" />
          </button>
          <button
            onClick={addCodeBlock}
            className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
              editor?.isActive("codeBlock") ? "bg-blue-100 text-blue-700" : ""
            }`}
            title="Code Block"
          >
            <Terminal className="w-4 h-4" />
          </button>
          {editor?.isActive("codeBlock") && (
            <select
              onChange={(e) => setCodeBlockLanguage(e.target.value)}
              className="text-sm border border-gray-300 rounded px-2 py-1 bg-white hover:border-blue-400 transition-colors duration-150"
              title="Code Language"
            >
              <option value="">Select Language</option>
              {codeLanguages.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Clear Formatting */}
        <div className="flex items-center gap-1">
          <button
            onClick={clearFormatting}
            className="p-2 rounded hover:bg-gray-200 transition-colors duration-150"
            title="Clear Formatting"
          >
            <Eraser className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditorToolbar;
