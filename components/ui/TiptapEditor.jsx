"use client";
import React, { useState, useCallback } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableHeader from "@tiptap/extension-table-header";
import TableCell from "@tiptap/extension-table-cell";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import Color from "@tiptap/extension-color";
import TextStyle from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import Youtube from "@tiptap/extension-youtube";
import FontFamily from "@tiptap/extension-font-family";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import HorizontalRule from "@tiptap/extension-horizontal-rule";
import Strike from "@tiptap/extension-strike";
import Code from "@tiptap/extension-code";
import BulletList from "@tiptap/extension-bullet-list";
import Document from "@tiptap/extension-document";
import ListItem from "@tiptap/extension-list-item";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import Heading from "@tiptap/extension-heading";
import OrderedList from "@tiptap/extension-ordered-list";
import Blockquote from "@tiptap/extension-blockquote";
import { createLowlight, common } from "lowlight";

import Placeholder from "@tiptap/extension-placeholder";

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
  Save,
  FileText,
  Code as LucideCode,
  Undo,
  Redo,
  Eraser,
  Quote,
  Terminal,
} from "lucide-react";

const lowlight = createLowlight(common);

const BlogEditor = ({ content, onContentChange, isPreview }) => {
  const [blogTitle, setBlogTitle] = useState("");
  const [selectedFont, setSelectedFont] = useState("Inter");
  const [selectedColor, setSelectedColor] = useState("#000000");

  const editor = useEditor({
    extensions: [
      Document,
      StarterKit.configure({
        document: false,
        heading: false,
        bulletList: false,
        orderedList: false,
        listItem: false,
        Code,
        strike: false,
        horizontalRule: false,
        codeBlock: false,
        blockquote: false,
        history: true,
      }),
      Heading.configure({
        levels: [1, 2, 3, 4, 5, 6],
        HTMLAttributes: { class: "editor-heading" },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { class: "editor-link" },
      }),
      Image.configure({
        inline: true,
        HTMLAttributes: { class: "editor-image" },
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: { class: "editor-table" },
      }),
      TableRow.configure({ HTMLAttributes: { class: "editor-table-row" } }),
      TableHeader.configure({
        HTMLAttributes: { class: "editor-table-header" },
      }),
      TableCell.configure({ HTMLAttributes: { class: "editor-table-cell" } }),
      Highlight.configure({
        multicolor: true,
        HTMLAttributes: { class: "editor-highlight" },
      }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Color.configure({ types: ["textStyle"] }),
      TextStyle,
      Underline,
      Youtube.configure({
        controls: false,
        nocookie: true,
        HTMLAttributes: { class: "editor-youtube" },
      }),
      FontFamily.configure({ types: ["textStyle"] }),
      TaskList.configure({ HTMLAttributes: { class: "editor-task-list" } }),
      TaskItem.configure({
        nested: true,
        HTMLAttributes: { class: "editor-task-item" },
      }),
      HorizontalRule.configure({ HTMLAttributes: { class: "editor-hr" } }),
      Strike,
      Code.configure({ HTMLAttributes: { class: "editor-inline-code" } }),
      BulletList.configure({ HTMLAttributes: { class: "editor-bullet-list" } }),
      OrderedList.configure({
        HTMLAttributes: { class: "editor-ordered-list" },
      }),
      ListItem.configure({ HTMLAttributes: { class: "editor-list-item" } }),
      // CodeBlockLowlight.configure({
      //   lowlight,
      //   HTMLAttributes: { class: "editor-code-block" },
      // }),
      Blockquote.configure({ HTMLAttributes: { class: "editor-blockquote" } }),
      Placeholder.configure({
        placeholder: ({ node }) => {
          if (node.type.name === "heading") return "What's the heading?";
          if (node.type.name === "codeBlock") return "Write your code here...";
          return "Start writing your blog post here...";
        },
        emptyEditorClass: "is-editor-empty",
        emptyNodeClass: "is-empty",
      }),
    ],
    content: content || "<p>Start writing your blog post here...</p>",
    editorProps: { attributes: { class: "editor-content" } },
    onUpdate: ({ editor }) => {
      onContentChange(editor.getHTML());
    },
  });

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

  const saveBlog = () => {
    const blogContent = {
      title: blogTitle,
      html: editor?.getHTML(),
      json: editor?.getJSON(),
    };
    console.log("Blog saved:", blogContent);
    alert("Blog saved successfully! Check console for details.");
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
    if (type === "paragraph") editor?.chain().focus().setParagraph().run();
    else if (type.startsWith("h")) {
      const level = parseInt(type.substring(1));
      editor?.chain().focus().toggleHeading({ level }).run();
    } else if (type === "codeBlock")
      editor?.chain().focus().toggleCodeBlock().run();
  };

  if (!editor) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-600">
        Loading editor...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <FileText className="w-8 h-8 text-blue-600" />
            Blog Editor
          </h1>
          <div className="flex gap-3">
            <button
              onClick={saveBlog}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2 font-medium transition-colors duration-200"
              title="Save Blog Post"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
          </div>
        </div>

        {/* <input
          type="text"
          placeholder="Enter your blog title..."
          value={blogTitle}
          onChange={(e) => setBlogTitle(e.target.value)}
          className="w-full text-2xl font-semibold border border-gray-300 outline-none bg-gray-50 p-3 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all duration-200"
        /> */}
      </div>

      {!isPreview && (
        <>
          <div className="border border-gray-300 rounded-t-lg bg-gray-50 p-4 sticky top-0 z-10">
            <div className="flex flex-wrap items-center gap-2">
              {/* Text Formatting */}
              <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
                <button
                  onClick={() => editor.chain().focus().toggleBold().run()}
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive("bold") ? "bg-blue-100 text-blue-700" : ""
                  }`}
                  title="Bold (Ctrl+B)"
                >
                  <Bold className="w-4 h-4" />
                </button>
                <button
                  onClick={() => editor.chain().focus().toggleItalic().run()}
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive("italic") ? "bg-blue-100 text-blue-700" : ""
                  }`}
                  title="Italic (Ctrl+I)"
                >
                  <Italic className="w-4 h-4" />
                </button>
                <button
                  onClick={() => editor.chain().focus().toggleUnderline().run()}
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive("underline")
                      ? "bg-blue-100 text-blue-700"
                      : ""
                  }`}
                  title="Underline (Ctrl+U)"
                >
                  <LucideUnderline className="w-4 h-4" />
                </button>
                <button
                  onClick={() => editor.chain().focus().toggleStrike().run()}
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive("strike") ? "bg-blue-100 text-blue-700" : ""
                  }`}
                  title="Strikethrough"
                >
                  <Strikethrough className="w-4 h-4" />
                </button>
                <button
                  onClick={() => editor.chain().focus().toggleHighlight().run()}
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive("highlight")
                      ? "bg-blue-100 text-blue-700"
                      : ""
                  }`}
                  title="Highlight"
                >
                  <Highlighter className="w-4 h-4" />
                </button>
              </div>

              {/* Block Types */}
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

              {/* Lists and Blocks */}
              <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
                <button
                  onClick={() =>
                    editor.chain().focus().toggleBulletList().run()
                  }
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive("bulletList")
                      ? "bg-blue-100 text-blue-700"
                      : ""
                  }`}
                  title="Bullet List"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    editor.chain().focus().toggleOrderedList().run()
                  }
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive("orderedList")
                      ? "bg-blue-100 text-blue-700"
                      : ""
                  }`}
                  title="Numbered List"
                >
                  <ListOrdered className="w-4 h-4" />
                </button>
                <button
                  onClick={() => editor.chain().focus().toggleTaskList().run()}
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive("taskList")
                      ? "bg-blue-100 text-blue-700"
                      : ""
                  }`}
                  title="Task List"
                >
                  <CheckSquare className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    editor.chain().focus().toggleBlockquote().run()
                  }
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive("blockquote")
                      ? "bg-blue-100 text-blue-700"
                      : ""
                  }`}
                  title="Blockquote"
                >
                  <Quote className="w-4 h-4" />
                </button>
              </div>
              {/* Alignment */}
              <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
                <button
                  onClick={() =>
                    editor.chain().focus().setTextAlign("left").run()
                  }
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive({ textAlign: "left" })
                      ? "bg-blue-100 text-blue-700"
                      : ""
                  }`}
                  title="Align Left"
                >
                  <AlignLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    editor.chain().focus().setTextAlign("center").run()
                  }
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive({ textAlign: "center" })
                      ? "bg-blue-100 text-blue-700"
                      : ""
                  }`}
                  title="Align Center"
                >
                  <AlignCenter className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    editor.chain().focus().setTextAlign("right").run()
                  }
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive({ textAlign: "right" })
                      ? "bg-blue-100 text-blue-700"
                      : ""
                  }`}
                  title="Align Right"
                >
                  <AlignRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    editor.chain().focus().setTextAlign("justify").run()
                  }
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive({ textAlign: "justify" })
                      ? "bg-blue-100 text-blue-700"
                      : ""
                  }`}
                  title="Align Justify"
                >
                  <AlignJustify className="w-4 h-4" />
                </button>
              </div>

              {/* Media & Elements */}
              <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
                <button
                  onClick={setLink}
                  className={`p-2 rounded hover:bg-gray-200 transition-colors duration-150 ${
                    editor.isActive("link") ? "bg-blue-100 text-blue-700" : ""
                  }`}
                  title="Add/Edit Link"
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
                  onClick={() =>
                    editor.chain().focus().setHorizontalRule().run()
                  }
                  className="p-2 rounded hover:bg-gray-200 transition-colors duration-150"
                  title="Insert Horizontal Rule"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>

              {/* Font Family & Color */}
              <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
                <Type className="w-4 h-4 text-gray-600" />
                <select
                  value={selectedFont}
                  onChange={(e) => {
                    setSelectedFont(e.target.value);
                    editor.chain().focus().setFontFamily(e.target.value).run();
                  }}
                  className="text-sm border border-gray-300 rounded px-2 py-1 bg-white hover:border-blue-400 transition-colors duration-150"
                  title="Change Font Family"
                >
                  {fontOptions.map((font) => (
                    <option key={font} value={font}>
                      {font}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1 border-r border-gray-300 pr-2">
                <Palette className="w-4 h-4 text-gray-600" />
                <input
                  type="color"
                  value={selectedColor}
                  onChange={(e) => {
                    setSelectedColor(e.target.value);
                    editor.chain().focus().setColor(e.target.value).run();
                  }}
                  className="w-8 h-8 rounded border border-gray-300 cursor-pointer"
                  title="Pick Text Color"
                />
                <button
                  onClick={() => {
                    editor.chain().focus().unsetColor().run();
                    setSelectedColor("#000000");
                  }}
                  className="p-2 rounded hover:bg-gray-200 transition-colors duration-150"
                  title="Clear Text Color"
                >
                  <Eraser className="w-4 h-4" />
                </button>
              </div>

              {/* History Controls */}
              <div className="flex items-center gap-1 ml-auto">
                <button
                  onClick={() => editor.chain().focus().undo().run()}
                  disabled={!editor.can().undo()}
                  className="p-2 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
                  title="Undo (Ctrl+Z)"
                >
                  <Undo className="w-4 h-4" />
                </button>
                <button
                  onClick={() => editor.chain().focus().redo().run()}
                  disabled={!editor.can().redo()}
                  className="p-2 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
                  title="Redo (Ctrl+Y)"
                >
                  <Redo className="w-4 h-4" />
                </button>
                <button
                  onClick={clearFormatting}
                  className="p-2 rounded hover:bg-gray-200 transition-colors duration-150"
                  title="Clear All Formatting"
                >
                  <Eraser className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <EditorContent editor={editor} />
        </>
      )}

      {isPreview && (
        <div className="border border-gray-300 rounded-lg p-6 bg-white shadow-inner">
          <div
            className="prose prose-lg max-w-none tiptap-preview"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>
      )}
    </div>
  );
};

export default BlogEditor;

<style jsx>{`
  .editor-content {
    min-height: 500px;
    padding: 24px;
    border: 1px solid #d1d5db;
    border-radius: 0 0 8px 8px;
    outline: none;
    overflow-y: auto;
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      sans-serif;
    line-height: 1.7;
    color: #1f2937;
    background: #ffffff;
  }

  .editor-content:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  .editor-content .editor-heading {
    font-weight: 700;
    margin-top: 2rem;
    margin-bottom: 1rem;
    color: #111827;
    line-height: 1.2;
  }

  .editor-content h1.editor-heading {
    font-size: 2.25rem;
    margin-top: 0;
    border-bottom: 3px solid #3b82f6;
    padding-bottom: 0.5rem;
  }

  .editor-content h2.editor-heading {
    font-size: 1.875rem;
    border-bottom: 2px solid #6b7280;
    padding-bottom: 0.25rem;
  }

  .editor-content h3.editor-heading {
    font-size: 1.5rem;
    color: #374151;
  }

  .editor-content h4.editor-heading {
    font-size: 1.25rem;
    color: #4b5563;
  }

  .editor-content h5.editor-heading {
    font-size: 1.125rem;
    color: #6b7280;
    font-weight: 600;
  }

  .editor-content h6.editor-heading {
    font-size: 1rem;
    color: #9ca3af;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .editor-content p {
    margin-bottom: 1rem;
    font-size: 1rem;
    line-height: 1.7;
  }

  .editor-content .editor-link {
    color: #3b82f6;
    text-decoration: underline;
    transition: color 0.2s;
  }

  .editor-content .editor-link:hover {
    color: #1d4ed8;
  }

  .editor-content .editor-bullet-list {
    list-style-type: disc;
    padding-left: 1.5rem;
    margin: 1rem 0;
  }

  .editor-content .editor-ordered-list {
    list-style-type: decimal;
    padding-left: 1.5rem;
    margin: 1rem 0;
  }

  .editor-content .editor-list-item {
    margin-bottom: 0.5rem;
    line-height: 1.6;
  }

  .editor-content .editor-task-list {
    list-style-type: none;
    padding-left: 0;
    margin: 1rem 0;
  }

  .editor-content .editor-task-item {
    display: flex;
    align-items: flex-start;
    margin-bottom: 0.5rem;
  }

  .editor-content .editor-task-item input[type="checkbox"] {
    margin-right: 0.5rem;
    margin-top: 0.25rem;
  }

  .editor-content .editor-inline-code {
    background-color: #f3f4f6;
    color: #dc2626;
    padding: 0.125rem 0.25rem;
    border-radius: 0.25rem;
    font-family: "Courier New", Monaco, "Lucida Console", monospace;
    font-size: 0.875rem;
    font-weight: 500;
  }

  .editor-content .editor-code-block {
    background-color: #1f2937;
    color: #f9fafb;
    padding: 1.5rem;
    border-radius: 0.5rem;
    margin: 1.5rem 0;
    overflow-x: auto;
    font-family: "Courier New", Monaco, "Lucida Console", monospace;
    font-size: 0.875rem;
    line-height: 1.5;
    border: 1px solid #374151;
    position: relative;
  }

  .editor-content .editor-code-block::before {
    content: attr(data-language);
    position: absolute;
    top: 0.5rem;
    right: 0.75rem;
    background-color: #374151;
    color: #9ca3af;
    padding: 0.25rem 0.5rem;
    border-radius: 0.25rem;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .editor-content .editor-code-block pre {
    margin: 0;
    padding: 0;
    background: transparent;
    overflow: visible;
  }

  .editor-content .editor-code-block code {
    color: inherit;
    background: transparent;
    font-size: inherit;
    padding: 0;
  }

  .editor-content .editor-blockquote {
    border-left: 4px solid #3b82f6;
    padding-left: 1rem;
    margin: 1.5rem 0;
    font-style: italic;
    color: #4b5563;
    background-color: #f8fafc;
    padding: 1rem;
    border-radius: 0.25rem;
  }

  .editor-content .editor-table {
    border-collapse: collapse;
    margin: 1.5rem 0;
    width: 100%;
    border: 1px solid #d1d5db;
    border-radius: 0.5rem;
    overflow: hidden;
  }

  .editor-content .editor-table-header {
    background-color: #f3f4f6;
    font-weight: 600;
    color: #374151;
  }

  .editor-content .editor-table-cell {
    border: 1px solid #d1d5db;
    padding: 0.75rem;
    text-align: left;
  }

  .editor-content .editor-table-row:hover {
    background-color: #f9fafb;
  }

  .editor-content .editor-highlight {
    background-color: #fef3c7;
    padding: 0.125rem 0.25rem;
    border-radius: 0.25rem;
  }

  .editor-content .editor-image {
    max-width: 100%;
    height: auto;
    border-radius: 0.5rem;
    margin: 1.5rem 0;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }

  .editor-content .editor-youtube {
    border-radius: 0.5rem;
    overflow: hidden;
    margin: 1.5rem 0;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }

  .editor-content .editor-hr {
    margin: 2rem 0;
    border: none;
    border-top: 2px solid #e5e7eb;
    border-radius: 1px;
  }

  .editor-content .is-empty::before {
    content: attr(data-placeholder);
    color: #9ca3af;
    font-style: italic;
    pointer-events: none;
    height: 0;
    float: left;
  }

  .editor-content *:focus {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
    border-radius: 0.25rem;
  }

  .tiptap-preview {
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      sans-serif;
    line-height: 1.7;
    color: #1f2937;
  }

  .tiptap-preview h1 {
    font-size: 2.25rem;
    font-weight: 700;
    margin-top: 0;
    margin-bottom: 1rem;
    border-bottom: 3px solid #3b82f6;
    padding-bottom: 0.5rem;
  }
  .tiptap-preview h2 {
    font-size: 1.875rem;
    font-weight: 700;
    margin-top: 2rem;
    margin-bottom: 1rem;
    border-bottom: 2px solid #6b7280;
    padding-bottom: 0.25rem;
  }
  .tiptap-preview h3 {
    font-size: 1.5rem;
    font-weight: 700;
    margin-top: 2rem;
    margin-bottom: 1rem;
    color: #374151;
  }
  .tiptap-preview h4 {
    font-size: 1.25rem;
    font-weight: 700;
    margin-top: 2rem;
    margin-bottom: 1rem;
    color: #4b5563;
  }
  .tiptap-preview h5 {
    font-size: 1.125rem;
    font-weight: 600;
    margin-top: 2rem;
    margin-bottom: 1rem;
    color: #6b7280;
  }
  .tiptap-preview h6 {
    font-size: 1rem;
    font-weight: 600;
    margin-top: 2rem;
    margin-bottom: 1rem;
    color: #9ca3af;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`}</style>;
