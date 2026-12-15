import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  dark,
  vscDarkPlus,
} from "react-syntax-highlighter/dist/esm/styles/prism";

const CodePreview = () => {
  const code = `async function fetchuser(id) {
    const res = await fetch(
     \`/api/users/\${id}\`
  );
  const data = await res.json();
  return data;

  // No error handling ⚠
}`;
  return (
    <div className="border border-zinc-700 bg-zinc-900 rounded-2xl h-100 w-200 overflow-hidden">
      <section className="h-10 w-full flex items-center gap-4 border-b border-zinc-700 bg-zinc-900">
        <div className="flex gap-2 items-center pl-3">
          <span className="h-3 w-3 rounded-full bg-red-500 inline-block"></span>
          <span className="h-3 w-3 rounded-full bg-yellow-500 inline-block"></span>
          <span className="h-3 w-3 rounded-full bg-green-500 inline-block"></span>
        </div>
        <span className="text-gray-500 text-center text-sm">
          kritiq.dev/review
        </span>
      </section>
      <div className="flex h-full">
        <div className="border-r w-1/2 border-zinc-700">
          <section className="overflow-auto mt-5">
            <span className="text-gray-600 ml-3">EDITOR</span>
            <div>
              <SyntaxHighlighter
                language="javascript"
                style={vscDarkPlus}
                showLineNumbers
                customStyle={{ background: "transparent", margin: 0 }}
              >
                {code}
              </SyntaxHighlighter>
            </div>
          </section>
        </div>
        <div className="w-1/2">
          <section className="overflow-auto mt-5">
            <div className="flex justify-around">
              <span className="text-gray-600 ml-3">AI FEEDBACK</span>
              <span className="text-green-500 text-xs text-center tracking-wide">
                STREAMING
              </span>
            </div>
            <div className="flex flex-col mt-5 gap-3">
              <div className="flex items-center gap-2 ml-3 justify-center">
                <span className="h-2 w-2 rounded-full bg-red-500 inline-block"></span>
                <div>
                  <span>Missing error handling</span>
                  <span>
                    Wrap fetch in try/catch to handle network failures.
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 ml-3 justify-center">
                <span className="h-2 w-2 rounded-full bg-yellow-500 inline-block"></span>
                <div>
                  <span>Status not checked</span>
                  <span>Add if(!res.ok) before calling .json()</span>
                </div>
              </div>
              <div className="flex items-center gap-2 ml-3 justify-center">
                <span className="h-2 w-2 rounded-full bg-green-500 inline-block"></span>
                <div>
                  <span>Add TypeScript types</span>
                  <span> Annotate return type as Promise&lt;User&gt;</span>
                </div>
              </div>
              <div className="flex justify-around mt-4">
                <div className="text-red-700 text-2xl py-2 px-8 bg-red-300 rounded-md">
                  6
                </div>
                <div className="text-yellow-700 text-2xl py-2 px-8 bg-yellow-300 rounded-md">
                  7
                </div>
                <div className="text-green-700 text-2xl py-2 px-8 bg-green-300 rounded-md">
                  8
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CodePreview;
