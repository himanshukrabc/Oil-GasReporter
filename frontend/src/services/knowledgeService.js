import { KNOWLEDGE_DOCS } from '../data/knowledge';

const MAX_SOURCES = 3;

function findDocs(query) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

  return KNOWLEDGE_DOCS.map((doc) => {
    const title = doc.title.toLowerCase();
    const body = `${doc.snippet} ${doc.source} ${doc.type}`.toLowerCase();
    const tags = doc.tags.join(' ');
    let score = 0;
    for (const t of terms) {
      if (title.includes(t)) score += 3;
      if (tags.includes(t)) score += 2;
      if (body.includes(t)) score += 1;
    }
    return { doc, score };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_SOURCES)
    .map((s) => s.doc);
}

// Mock answer. Replace with a real retrieval + LLM call later.
// Returns { text, sources }.
export function askKnowledge(question) {
  const sources = findDocs(question);

  if (sources.length === 0) {
    return {
      text: "I couldn't find anything about that in the knowledge base. Try rephrasing, or ask about a basin, piece of equipment, or standard.",
      sources: [],
    };
  }

  const [top, ...rest] = sources;
  const more = rest.length > 0 ? ` I also found ${rest.length} related ${rest.length === 1 ? 'document' : 'documents'} below.` : '';
  return { text: `${top.snippet}${more}`, sources };
}
