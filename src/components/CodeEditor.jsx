import { useEffect, useRef } from 'react';
import { EditorState, Compartment } from '@codemirror/state';
import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { bracketMatching, HighlightStyle, indentOnInput, indentUnit, syntaxHighlighting } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { cpp } from '@codemirror/lang-cpp';
import { java } from '@codemirror/lang-java';
import { python } from '@codemirror/lang-python';
import { javascript } from '@codemirror/lang-javascript';

const LANG_EXT = { c: cpp, cpp, java, python, javascript };

// Colours for the dark editor (the built-in set is made for light backgrounds).
const darkColours = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.moduleKeyword, t.operatorKeyword, t.definitionKeyword], color: '#c792ea' },
  { tag: [t.string, t.special(t.string), t.regexp], color: '#c3e88d' },
  { tag: [t.number, t.bool, t.null, t.atom], color: '#f78c6c' },
  { tag: [t.comment, t.lineComment, t.blockComment], color: '#7d86a8', fontStyle: 'italic' },
  { tag: [t.typeName, t.className, t.namespace], color: '#ffcb6b' },
  { tag: [t.function(t.variableName), t.function(t.propertyName), t.definition(t.variableName)], color: '#82aaff' },
  { tag: [t.propertyName, t.attributeName], color: '#89ddff' },
  { tag: [t.operator, t.punctuation, t.bracket], color: '#a9b4d6' },
  { tag: [t.meta, t.processingInstruction], color: '#f07178' },
]);

// Colours for the light editor.
const lightColours = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.moduleKeyword, t.operatorKeyword, t.definitionKeyword], color: '#7c3aed' },
  { tag: [t.string, t.special(t.string), t.regexp], color: '#0a7d3c' },
  { tag: [t.number, t.bool, t.null, t.atom], color: '#c2410c' },
  { tag: [t.comment, t.lineComment, t.blockComment], color: '#7a8099', fontStyle: 'italic' },
  { tag: [t.typeName, t.className, t.namespace], color: '#b45309' },
  { tag: [t.function(t.variableName), t.function(t.propertyName), t.definition(t.variableName)], color: '#1d4ed8' },
  { tag: [t.propertyName, t.attributeName], color: '#0e7490' },
  { tag: [t.operator, t.punctuation, t.bracket], color: '#4b5372' },
  { tag: [t.meta, t.processingInstruction], color: '#be123c' },
]);
const indentOf = (n) => indentUnit.of(' '.repeat(n));

/** A code editor (CodeMirror 6) that follows the site's colours. Loaded only on coding pages. */
export default function CodeEditor({ value, onChange, language, label = 'Code editor', theme = 'dark', fontSize = 14, tabSize = 4, wrap = false }) {
  const host = useRef(null);
  const view = useRef(null);
  const lang = useRef(new Compartment());
  const look = useRef(new Compartment());
  const tabs = useRef(new Compartment());
  const wrapping = useRef(new Compartment());
  const changed = useRef(onChange);
  changed.current = onChange;

  useEffect(() => {
    view.current = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          // A lean set (no search or autocomplete menus) so the editor downloads quickly on phones.
          lineNumbers(), highlightActiveLineGutter(), highlightActiveLine(), drawSelection(), history(), indentOnInput(),
          bracketMatching(), closeBrackets(), look.current.of(syntaxHighlighting(theme === 'light' ? lightColours : darkColours)),
          keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
          tabs.current.of([EditorState.tabSize.of(tabSize), indentOf(tabSize)]),
          wrapping.current.of(wrap ? EditorView.lineWrapping : []),
          lang.current.of(LANG_EXT[language]()),
          EditorView.contentAttributes.of({ 'aria-label': label, autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false' }),
          EditorView.updateListener.of((u) => { if (u.docChanged) changed.current(u.state.doc.toString()); }),
        ],
      }),
    });
    return () => view.current.destroy();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Settings (theme, tab size, wrapping) apply without losing the text or the cursor.
  useEffect(() => {
    view.current?.dispatch({ effects: [
      look.current.reconfigure(syntaxHighlighting(theme === 'light' ? lightColours : darkColours)),
      tabs.current.reconfigure([EditorState.tabSize.of(tabSize), indentOf(tabSize)]),
      wrapping.current.reconfigure(wrap ? EditorView.lineWrapping : []),
    ] });
  }, [theme, tabSize, wrap]);

  // A new language or a reset replaces the text and the highlighting.
  useEffect(() => {
    const v = view.current;
    if (!v) return;
    v.dispatch({ effects: lang.current.reconfigure(LANG_EXT[language]()) });
    if (v.state.doc.toString() !== value) v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: value } });
  }, [language, value]);

  return <div className="code-editor" ref={host} data-cm={theme} style={{ '--cm-fs': `${fontSize}px` }} />;
}
