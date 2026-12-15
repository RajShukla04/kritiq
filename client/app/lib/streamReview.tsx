export const StreamReview = async (
  code: string,
  onToken: (text: string) => void,
): Promise<void> => {
  const res = await fetch("http://localhost:4001/api/review", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ code }),
  });

  if (!res.ok || !res.body) throw new Error("AI Busy");

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split("\n\n");
    buffer = events.pop() ?? "";

    for (const evt of events) {
      if (!evt.startsWith("data: ")) continue;
      const data = evt.slice(6);
      if (data === "[DONE]") return;

      const parsed = JSON.parse(data);
      if (parsed.error) throw new Error(parsed.error);
      onToken(parsed.content);
    }
  }
};
