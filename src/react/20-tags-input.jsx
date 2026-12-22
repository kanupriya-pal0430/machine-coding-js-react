import { useState } from "react";

export default function TagsInput() {
  const [tags, setTags] = useState([]);
  const [text, setText] = useState("");

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault(); // keep the comma out of the input
      const tag = text.trim();
      if (tag && !tags.includes(tag)) setTags([...tags, tag]); // no duplicates
      setText("");
    }
    // Backspace on an empty input: remove the last tag
    if (e.key === "Backspace" && !text) setTags(tags.slice(0, -1));
  };

  return (
    <>
      {tags.map((tag) => (
        <button key={tag} className="tag" aria-label={`Remove ${tag}`} onClick={() => setTags(tags.filter((t) => t !== tag))}>{tag} ×</button>
      ))}
      <input
        placeholder="Type and press Enter"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
      />
    </>
  );
}
