import { useEffect, useState } from 'react';

// Short "code typing" intro: two lines that finish in about 0.8 s, then the screen fades out.
const PRELOADER_DELAY_MS = 800;
const FADE_MS = 350;

const LINES = [
  ['developer', '"Asif Mohamed Mohideen"'],
  ['role', '"Web Developer & Data Analyst"'],
];

export default function Preloader() {
  const [stage, setStage] = useState('show'); // show -> fading -> gone

  useEffect(() => {
    let t1, t2;
    const start = () => {
      t1 = setTimeout(() => {
        setStage('fading');
        t2 = setTimeout(() => setStage('gone'), FADE_MS);
      }, PRELOADER_DELAY_MS);
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => { clearTimeout(t1); clearTimeout(t2); window.removeEventListener('load', start); };
  }, []);

  const style = stage === 'gone' ? { display: 'none' } : stage === 'fading' ? { opacity: 0 } : undefined;
  return (
    <div id="preloader" className={stage === 'show' ? undefined : 'is-done'} style={style} aria-hidden="true">
      <div className="grid-overlay"></div>
      <div className="code-box">
        {LINES.map(([name, value]) => (
          // one step per character, so letters appear one at a time
          <span className="code-line" key={name} style={{ animationTimingFunction: `steps(${`const ${name} = ${value};`.length}, end)` }}>
            <span className="keyword">const</span> <span className="var">{name}</span> <span className="op">=</span> <span className="str">{value}</span>;
          </span>
        ))}
        <span className="loader-bar"><span></span></span>
      </div>
    </div>
  );
}
