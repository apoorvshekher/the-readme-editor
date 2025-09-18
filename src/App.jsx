import { InlineMath, BlockMath } from 'react-katex';
  const markdownComponents = {
    math: ({ value }) => <BlockMath>{value}</BlockMath>,
    inlineMath: ({ value }) => <InlineMath>{value}</InlineMath>,
  };

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import './App.css';
import 'katex/dist/katex.min.css';

function App() {
  const [markdown, setMarkdown] = useState(`# Welcome to README.md Editor\n\nType your markdown on the left!`);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`container fullscreen${darkMode ? ' dark' : ''}`}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div className="heading">README.md Editor</div>
        <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
          <span style={{fontSize:'0.95rem',color:darkMode?'#fff':'#000'}}>Dark Mode</span>
          <label className="switch">
            <input type="checkbox" checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
            <span className="slider"></span>
          </label>
        </div>
      </div>
      <div className="editor-preview">
        <textarea
          className="editor"
          value={markdown}
          onChange={e => setMarkdown(e.target.value)}
          placeholder="Type your README.md markdown here..."
          style={darkMode ? {background:'#181818',color:'#fff',border:'1px solid #333'} : {background:'#fff',color:'#000',border:'1px solid #000'}}
        />
        <div className="preview" style={darkMode ? {background:'#181818',color:'#fff',border:'1px solid #fff'} : {background:'#fff',color:'#000',border:'1px solid #000'}}>
          <ReactMarkdown
            remarkPlugins={[remarkMath]}
            rehypePlugins={[rehypeKatex]}
            components={markdownComponents}
          >
            {markdown}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}

export default App;
