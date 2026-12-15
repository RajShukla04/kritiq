"use client";
import { useState } from "react";
import { StreamReview } from "../../lib/streamReview";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

export default function Review() {
  const [code, setCode] = useState<string>("");
  const [reply, setReply] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  async function handleReview(): Promise<void> {
    setReply("");
    setLoading(true);
    try {
      await StreamReview(code, (t: string) => {
        setLoading(false);
        setReply((prev) => prev + t);
      });
    } catch (e) {
      console.error(e);
      setReply("AI is Busy. Please Try Again Later!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-1">Code Review</h1>
        <p className="text-gray-400 mb-6">
          Paste your code and get a quick review.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <textarea
              className="w-full h-[60vh] bg-gray-800 border border-gray-700 rounded-xl p-4 font-mono text-sm text-gray-100 placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Paste your code here..."
              spellCheck={false}
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <button
              onClick={handleReview}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-2 rounded-lg cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Review Code
            </button>
          </div>
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-5 min-h-[60vh] overflow-auto">
            {loading && (
              <p className="text-gray-400 animate-pulse">Thinking...</p>
            )}
            {!loading && !reply && (
              <p className="text-gray-500">Your review will show up here.</p>
            )}
            <div className="text-sm leading-relaxed text-gray-200">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                components={{
                  h1: ({ children }) => (
                    <h1 className="text-xl font-bold text-white mt-4 mb-2">
                      {children}
                    </h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-lg font-semibold text-white mt-4 mb-2">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="font-semibold text-white mt-3 mb-1">
                      {children}
                    </h3>
                  ),
                  p: ({ children }) => <p className="mb-3">{children}</p>,
                  strong: ({ children }) => (
                    <strong className="font-semibold text-white">
                      {children}
                    </strong>
                  ),
                  ul: ({ children }) => (
                    <ul className="list-disc pl-6 mb-3">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal pl-6 mb-3">{children}</ol>
                  ),
                  li: ({ children }) => <li className="mb-1">{children}</li>,
                  pre: ({ children }) => (
                    <pre className="my-3 rounded-lg overflow-hidden border border-gray-700 bg-[#0d1117]">
                      {children}
                    </pre>
                  ),
                  code: ({ className, children }) => {
                    if (className || String(children).includes("\n")) {
                      return <code className={className}>{children}</code>;
                    }
                    return (
                      <code className="bg-gray-700 text-pink-300 px-1.5 py-0.5 rounded">
                        {children}
                      </code>
                    );
                  },
                  table: ({ children }) => (
                    <table className="w-full my-3 border-collapse">
                      {children}
                    </table>
                  ),
                  th: ({ children }) => (
                    <th className="border border-gray-600 px-3 py-1 text-left">
                      {children}
                    </th>
                  ),
                  td: ({ children }) => (
                    <td className="border border-gray-700 px-3 py-1">
                      {children}
                    </td>
                  ),
                }}
              >
                {reply}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
