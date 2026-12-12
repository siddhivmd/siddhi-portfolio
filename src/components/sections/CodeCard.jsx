import { motion } from 'framer-motion';

// Each line is a list of [tokenType, text] pairs; '' means plain text.
const LINES = [
  [['cmt', '# profile.py']],
  [],
  [['key', 'class '], ['fn', 'Engineer'], ['', ':']],
  [['', '    name  = '], ['str', '"Siddhi Deshpande"']],
  [['', '    role  = '], ['str', '"Software Engineering Intern"']],
  [['', '    stack = ['], ['str', '"Python"'], ['', ', '], ['str', '"SQL"'], ['', ', '], ['str', '"Flask"'], ['', ', '], ['str', '"FastAPI"'], ['', ']']],
  [['', '    focus = ['], ['str', '"Backend"'], ['', ', '], ['str', '"REST APIs"'], ['', ', '], ['str', '"AI/ML"'], ['', ']']],
  [],
  [['key', '    def '], ['fn', 'build'], ['', '(self, idea):']],
  [['', '        design = '], ['fn', 'think'], ['', '(idea)']],
  [['key', '        return '], ['fn', 'ship'], ['', '('], ['fn', 'test'], ['', '(design))']],
];

const tokenClass = {
  key: 'text-code-key',
  str: 'text-code-str',
  fn: 'text-code-fn',
  cmt: 'text-code-cmt italic',
  '': 'text-fg/85',
};

/** Code-editor style card for the hero. Decorative: hidden from screen readers. */
export function CodeCard() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative"
    >
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(closest-side,var(--accent-soft),transparent)] blur-2xl" />

      <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl shadow-black/10 dark:shadow-black/40">
        <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]/80" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]/80" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]/80" />
          <span className="ml-3 rounded-md border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted">
            profile.py
          </span>
        </div>

        <pre className="overflow-x-auto px-4 py-5 font-mono text-[12.5px] leading-6 sm:px-5 sm:text-[13px]">
          <code>
            {LINES.map((tokens, i) => (
              <div key={i} className="flex">
                <span className="mr-4 inline-block w-5 shrink-0 text-right text-code-cmt select-none">{i + 1}</span>
                <span className="whitespace-pre">
                  {tokens.map(([type, text], j) => (
                    <span key={j} className={tokenClass[type]}>
                      {text}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </code>
        </pre>

        <div className="border-t border-line bg-surface-2/60 px-4 py-3 font-mono text-[12px] sm:px-5">
          <p className="text-muted">
            <span className="text-accent">❯</span> python -c <span className="text-code-str">"import profile"</span>
          </p>
          <p className="mt-1 flex items-center gap-2 text-fg/85">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Currently building at Idyllic Services
          </p>
        </div>
      </div>
    </motion.div>
  );
}
