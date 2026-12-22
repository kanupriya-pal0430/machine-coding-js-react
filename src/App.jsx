import { Fragment, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import CodeMirror, { EditorView } from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import { codeTheme } from "./codeTheme.js";
import { groups } from "./questions.js";
import DarkMode from "./react/25-dark-mode.jsx";
import "./style.css";

// Load each file two ways: as code (text) and as a live component
const codes = import.meta.glob("./{react,js,dsa,output}/*", { query: "?raw", import: "default", eager: true });
const demos = import.meta.glob("./react/*.jsx", { import: "default", eager: true });

const getId = () => location.hash.slice(1) || groups.react.list[0].id;
const loadDone = () => JSON.parse(localStorage.getItem("done-questions")) || [];

function App() {
  const [id, setId] = useState(getId);
  const [done, setDone] = useState(loadDone);

  useEffect(() => {
    const onChange = () => setId(getId());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  useEffect(() => {
    localStorage.setItem("done-questions", JSON.stringify(done));
  }, [done]);

  useEffect(() => {
    document.querySelector("aside .on")?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [id]);

  const groupName = groups[id.split("/")[0]] ? id.split("/")[0] : "react";
  const { list } = groups[groupName];
  const index = Math.max(0, list.findIndex((x) => x.id === id));
  const q = list[index];
  const doneCount = list.filter((x) => done.includes(x.id)).length;

  const toggleDone = () =>
    setDone(done.includes(q.id) ? done.filter((x) => x !== q.id) : [...done, q.id]);

  return (
    <div className="app" data-group={groupName}>
      <header>
        <strong>Machine Coding</strong>
        <nav>
          {Object.entries(groups).map(([name, g]) => (
            <a key={name} href={"#" + g.list[0].id} className={name === groupName ? "on" : ""}>{g.label}</a>
          ))}
        </nav>
        <div className="theme">{!q.id.includes("dark-mode") && <DarkMode />}</div>
      </header>

      <aside>
        <div className="progress">
          <span>{doneCount} of {list.length} done</span>
          <div><i style={{ width: `${(doneCount / list.length) * 100}%` }} /></div>
        </div>
        {list.map((x, i) => (
          <Fragment key={x.id}>
            {x.section && x.section !== list[i - 1]?.section && <h3 className="section">{x.section}</h3>}
            <a href={"#" + x.id} className={x === q ? "on" : ""}>
              <b className={done.includes(x.id) ? "tick" : ""}>{done.includes(x.id) ? "✓" : x.n}</b>
              {x.title}
            </a>
          </Fragment>
        ))}
      </aside>

      <Question
        key={q.id}
        q={q}
        isDone={done.includes(q.id)}
        onDone={toggleDone}
        prev={list[index - 1]}
        next={list[index + 1]}
      />
    </div>
  );
}

function Question({ q, isDone, onDone, prev, next }) {
  const isReact = q.id.startsWith("react");
  const isOutput = q.id.startsWith("output");
  const Demo = demos[q.path];

  const [code, setCode] = useState(codes[q.path]);
  const [logs, setLogs] = useState([]);
  const runId = useRef(0);

  const run = async (source) => {
    const current = ++runId.current; // ignore logs from an older run
    setLogs([]);
    const log = (...args) =>
      current === runId.current && setLogs((old) => [...old, args.map(show).join(" ")]);
    try {
      const fn = new Function("console", `return (async () => {${source}\n})()`);
      await fn({ log });
    } catch (e) {
      log(String(e));
    }
  };

  // Run JS files as soon as they open. For output questions, guess first
  useEffect(() => {
    setCode(codes[q.path]);
    if (!isReact && !isOutput) run(codes[q.path]);
    return () => { runId.current++; };
  }, [codes[q.path]]);

  return (
    <main>
      <div className="title">
        <h1>{q.title}</h1>
        <button className={isDone ? "mark on" : "mark"} aria-pressed={isDone} onClick={onDone}>
          {isDone ? "✓ Done" : "Mark as done"}
        </button>
      </div>

      <section className="editor">
        <div className="bar">
          <span>{q.path.replace("./", "src/")}</span>
          <div>
            <CopyButton text={code} />
            {!isReact && <button className="run" onClick={() => run(code)}>Run</button>}
          </div>
        </div>
        <CodeMirror
          value={code}
          theme={codeTheme}
          height="100%"
          editable={!isReact}
          onChange={setCode}
          extensions={[javascript({ jsx: true }), EditorView.lineWrapping]}
          basicSetup={{ foldGutter: false, highlightActiveLine: false, highlightActiveLineGutter: false }}
        />
      </section>

      <div className="side">
        <section className="card result">
          <h2>Result</h2>
          {isReact && <div className="demo"><Demo /></div>}
          {q.id.includes("event-delegation") && <div id="box" className="demo" />}
          {!isReact && (
            <pre>{logs.join("\n") || (isOutput ? "Guess the output first, then press Run" : " ")}</pre>
          )}
          {q.tryIt && <p className="try">{q.tryIt}</p>}
        </section>

        {isOutput ? (
          <details className="card say"><summary>Why?</summary><p>{q.say}</p></details>
        ) : (
          <section className="card say"><h2>What to say</h2><p>{q.say}</p></section>
        )}

        {q.wow && <section className="card wow"><h2>Line that impresses</h2><p>{q.wow}</p></section>}

        {q.ask.length > 0 && (
          <section className="card">
            <h2>Follow-up questions</h2>
            {q.ask.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </section>
        )}

        <div className="pager">
          {prev ? <a href={"#" + prev.id}>‹ {prev.title}</a> : <span />}
          {next && <a href={"#" + next.id}>{next.title} ›</a>}
        </div>
      </div>
    </main>
  );
}

function CopyButton({ text }) {
  const [label, setLabel] = useState("Copy");

  // Go back to "Copy" after 1.5 seconds
  useEffect(() => {
    if (label === "Copy") return;
    const id = setTimeout(() => setLabel("Copy"), 1500);
    return () => clearTimeout(id);
  }, [label]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel("Copied!");
    } catch {
      setLabel("Copy failed");
    }
  };

  const copied = label === "Copied!";
  return (
    <button className={copied ? "copy copied" : "copy"} onClick={copy} aria-live="polite">
      <svg key={label} viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        {copied ? (
          <path d="M5 13l5 5L20 7" />
        ) : (
          <>
            <rect x="9" y="9" width="11" height="11" rx="3" />
            <path d="M5 15a2 2 0 0 1-1-2V7a3 3 0 0 1 3-3h6a2 2 0 0 1 2 1" />
          </>
        )}
      </svg>
      {label}
    </button>
  );
}

const show = (x) => (typeof x === "object" && x !== null ? JSON.stringify(x) : String(x));

createRoot(document.getElementById("root")).render(<App />);
