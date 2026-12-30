"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const frames = [
  `
\n
           _____  \n
    　 　 ／ >    フ \n
　　  　  | 　 _　 _| \n
　 　 　　／  ミ _xノ\n
　　 　  /　　　 　 |\n
　　　  /　 ヽ　　 ﾉ\n
　 ／￣|　　 |　|　|\n
　| (￣ヽ＿_ヽ_)_)\n
　 ＼二二つ\n
`,
  `
\n
           _____  \n
    　 　 ／ >    フ \n
　　 　 z | 　 _　 _| \n
　 　 　　／  ミ _xノ\n
　　 　  /　　　 　 |\n
　　　  /　 ヽ　　 ﾉ\n
　 ／￣|　　 |　|　|\n
　| (￣ヽ＿_ヽ_)_)\n
　 ＼二二つ\n
`,
  `
\n
           _____  \n
    　z　 ／ >    フ \n
　　 　 z | 　 _　 _| \n
　 　 　　／  ミ _xノ\n
　　 　  /　　　 　 |\n
　　　  /　 ヽ　　 ﾉ\n
　 ／￣|　　 |　|　|\n
　| (￣ヽ＿_ヽ_)_)\n
　 ＼二二つ\n
`,
  `\n        \n
      Z    _____  \n
    　z　 ／ >    フ \n
　　　 　　| 　 _　 _| \n
　 　 　　／  ミ _xノ\n
　　 　  /　　　 　 |\n
　　　  /　 ヽ　　 ﾉ\n
　 ／￣|　　 |　|　|\n
　| (￣ヽ＿_ヽ_)_)\n
　 ＼二二つ\n
`,
  `\n      z \n
      Z    _____  \n
    　z　 ／ >    フ \n
　　　 　　| 　 _　 _| \n
　 　 　　／  ミ _xノ\n
　　 　  /　　　 　 |\n
　　　  /　 ヽ　　 ﾉ\n
　 ／￣|　　 |　|　|\n
　| (￣ヽ＿_ヽ_)_)\n
　 ＼二二つ\n
`,
  `\n      z \n
      Z    _____  \n
    　　  ／ >    フ \n
　　 　   | 　 _　 _| \n
　 　 　　／  ミ _xノ\n
　　 　  /　　　 　 |\n
　　　  /　 ヽ　　 ﾉ\n
　 ／￣|　　 |　|　|\n
　| (￣ヽ＿_ヽ_)_)\n
　 ＼二二つ\n
`,
  `\n      z \n
           _____  \n
    　　  ／ >    フ \n
　　 　   | 　 _　 _| \n
　 　 　　／  ミ _xノ\n
　　 　  /　　　 　 |\n
　　　  /　 ヽ　　 ﾉ\n
　 ／￣|　　 |　|　|\n
　| (￣ヽ＿_ヽ_)_)\n
　 ＼二二つ\n
`,
  `
\n
           _____  \n
    　 　 ／ >    フ \n
　　　 　　| 　 o　 o| \n
　 　 　　／  ミ _xノ\n
　　 　  /　　　 　 |\n
　　　  /　 ヽ　　 ﾉ\n
　 ／￣|　　 |　|　|\n
　| (￣ヽ＿_ヽ_)_)\n
　 ＼二二つ\n
`,
];

export default function Cat() {
  const [frame, setFrame] = useState(0);
  const [awake, setAwake] = useState(false);

  useEffect(() => {
    if (awake) {
      setFrame(7);
      return;
    }

    setFrame(0);
    const intervalId = setInterval(() => {
      setFrame((prev) => (prev === 6 ? 0 : prev + 1));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [awake]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 0.5, delay: 0.8 } }}
      viewport={{ once: true }}
      onMouseEnter={() => setAwake(true)}
      onMouseLeave={() => setAwake(false)}
      className="flex h-[160px] w-[180px] items-center justify-center overflow-hidden sm:h-[200px] sm:w-[220px]"
    >
      <div className="origin-center scale-85 sm:scale-100">
        <pre
          className="select-none text-[13px] sm:text-[14px]"
          style={{
            fontFamily: "Menlo, Monaco, Consolas, 'Courier New', monospace",
            lineHeight: "0.7",
            whiteSpace: "pre",
          }}
        >
          {frames[frame]}
        </pre>
      </div>
    </motion.div>
  );
}
