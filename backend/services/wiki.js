//fetching the summary from wikipedia
import fetch from "node-fetch";

export async function fetchSummary(title) {
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
    title
  )}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Summary not found");
  const data = await res.json();
  return data.extract;
}
