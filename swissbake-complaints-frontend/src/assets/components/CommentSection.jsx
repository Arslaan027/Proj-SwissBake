// MentionEditor.jsx
import React, {
  useState,
  useCallback,
  useMemo,
  useEffect,
  useRef,
} from "react";
import { createEditor, Transforms, Editor, Range } from "slate";
import { Slate, Editable, withReact, ReactEditor, useSlate } from "slate-react";
import { withHistory } from "slate-history";
import { Button } from "@heroui/react";

// -- 1) Some sample users to mention:
const USERS = ["Alice", "Bob", "Carlos", "Diana", "Eva"];

// -- 2) A small “plugin” to treat our mention nodes as inline:
const withMentions = (editor) => {
  const { isInline } = editor;
  editor.isInline = (element) =>
    element.type === "mention" ? true : isInline(element);
  return editor;
};

// -- 3) Insert a mention node at the current selection:
const insertMention = (editor, character) => {
  const mentionNode = {
    type: "mention",
    character,
    children: [{ text: "" }],
  };
  Transforms.insertNodes(editor, mentionNode);
  Transforms.move(editor); // put cursor after inserted mention
};

// -- 4) How to render a mention in the editor:
const Mention = ({ attributes, children, element }) => (
  <span
    {...attributes}
    contentEditable={false}
    style={{
      backgroundColor: "#eee",
      padding: "2px 4px",
      borderRadius: "4px",
      margin: "0 1px",
      display: "inline-block",
      fontSize: "0.9em",
    }}
  >
    @{element.character}
    {children}
  </span>
);

// -- 5) Toolbar and formatting helpers:
const isMarkActive = (editor, format) => {
  const marks = Editor.marks(editor);
  return marks ? marks[format] === true : false;
};
const toggleMark = (editor, format) => {
  const isActive = isMarkActive(editor, format);
  if (isActive) Editor.removeMark(editor, format);
  else Editor.addMark(editor, format, true);
};
const MarkButton = ({ format, icon }) => {
  const editor = useSlate();
  return (
    <Button
      onMouseDown={(e) => {
        e.preventDefault();
        toggleMark(editor, format);
      }}
      variant="light"
      size="sm"
      style={{
        marginRight: 8,
        fontWeight: isMarkActive(editor, format) ? "bold" : "normal",
      }}
    >
      {icon}
    </Button>
  );
};
const Toolbar = ({ children }) => (
  <div
    style={{
      borderBottom: "1px solid #ccc",
      padding: "8px 0",
      marginBottom: 8,
    }}
  >
    {children}
  </div>
);

// -- 6) The main editor component:
export default function CommentSection() {
  const editor = useMemo(
    () => withMentions(withHistory(withReact(createEditor()))),
    []
  );

  const [value, setValue] = useState([
    {
      type: "paragraph",
      children: [{ text: "Type @ to mention someone, or format text…" }],
    },
  ]);

  // state for “@” suggestions
  const [target, setTarget] = useState(null);
  const [search, setSearch] = useState("");
  const [index, setIndex] = useState(0);
  const ref = useRef();

  // filter users by the current search
  const filtered = USERS.filter((u) =>
    u.toLowerCase().startsWith(search.toLowerCase())
  );

  // reposition the suggestion box on every render
  useEffect(() => {
    if (target && filtered.length > 0) {
      const el = ref.current;
      const domRange = ReactEditor.toDOMRange(editor, target);
      const rect = domRange.getBoundingClientRect();
      el.style.top = `${rect.top + window.pageYOffset + 24}px`;
      el.style.left = `${rect.left + window.pageXOffset}px`;
    }
  }, [filtered.length, editor, index, search, target]);

  // handle key presses for navigation & selection
  const onKeyDown = useCallback(
    (event) => {
      if (target) {
        switch (event.key) {
          case "ArrowDown":
            event.preventDefault();
            setIndex((i) => (i + 1) % filtered.length);
            break;
          case "ArrowUp":
            event.preventDefault();
            setIndex((i) => (i + filtered.length - 1) % filtered.length);
            break;
          case "Tab":
          case "Enter":
            event.preventDefault();
            Transforms.select(editor, target);
            insertMention(editor, filtered[index]);
            setTarget(null);
            break;
          case "Escape":
            event.preventDefault();
            setTarget(null);
            break;
        }
      }
    },
    [target, filtered, index, editor]
  );

  // watch for typing “@” and update search string
  const onChange = useCallback(
    (newVal) => {
      setValue(newVal);

      const { selection } = editor;
      if (selection && Range.isCollapsed(selection)) {
        const [start] = Range.edges(selection);
        const wordBefore = Editor.before(editor, start, { unit: "word" });
        const beforeRange =
          wordBefore && Editor.range(editor, wordBefore, start);
        const beforeText = beforeRange && Editor.string(editor, beforeRange);
        const charBefore = beforeText && beforeText[0];

        if (charBefore === "@") {
          setTarget(beforeRange);
          setSearch("");
          setIndex(0);
          return;
        }

        if (target) {
          const from = Editor.point(editor, target.anchor);
          const to = start;
          const range = Editor.range(editor, from, to);
          const text = Editor.string(editor, range);
          setSearch(text);
        }
      } else {
        setTarget(null);
      }
    },
    [editor, target]
  );

  // render elements & leaves
  const renderElement = useCallback((props) => {
    switch (props.element.type) {
      case "mention":
        return <Mention {...props} />;
      default:
        return <p {...props.attributes}>{props.children}</p>;
    }
  }, []);
  const renderLeaf = useCallback((props) => {
    let { children, leaf, attributes } = props;
    if (leaf.bold) children = <strong>{children}</strong>;
    if (leaf.italic) children = <em>{children}</em>;
    if (leaf.underline) children = <u>{children}</u>;
    return <span {...attributes}>{children}</span>;
  }, []);

  return (
    <div
      className="w-full border rounded-lg"
    >
      <Slate editor={editor} initialValue={value} onChange={onChange} >
        <Toolbar>
          <MarkButton format="bold" icon="B" />
          <MarkButton format="italic" icon="I" />
          <MarkButton format="underline" icon="U" />
        </Toolbar>
        {/* <Editable
          renderElement={renderElement}
          renderLeaf={renderLeaf}
          onKeyDown={onKeyDown}
          placeholder="Start typing…"
          className="min-h-20"
        /> */}
      </Slate>

      {target && filtered.length > 0 && (
        <div
          ref={ref}
          style={{
            position: "absolute",
            zIndex: 1,
            background: "white",
            padding: 4,
            border: "1px solid #ccc",
          }}
        >
          {filtered.map((u, i) => (
            <div
              key={u}
              style={{
                padding: "1px 4px",
                background: i === index ? "#B4D5FF" : "transparent",
                cursor: "pointer",
              }}
            >
              {u}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}