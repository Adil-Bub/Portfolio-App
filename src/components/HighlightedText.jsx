import React from 'react';

const highlightPattern =
  /\b(?:4\+\s*YEARS(?: EXPERIENCE)?|BASED IN INDIA|Wells Fargo|mission-critical|mission critical|organisation-wide|organisation wide|human approval|data integrity|Millions|Layer 4|Full-stack|Primary contributor|Primary development contributor|11\.25\s*[×x]\+?|90\.6%|91\.1%|93%|128 sec|12 sec|2 GB\+?|25 GB\+?|32 min|6\+\s*hrs?|\d+(?:[,.]\d+)*\s?(?:%|×\+?|GB\+?|MB\+?|TB\+?|hrs?|hours?|minutes?|mins?|seconds?|sec))\b/i;

export default function HighlightedText({text}) {
  if (typeof text !== 'string') return text;

  const parts = [];
  let remaining = text;
  let key = 0;

  while (remaining) {
    const match = highlightPattern.exec(remaining);
    if (!match) {
      parts.push(remaining);
      break;
    }

    if (match.index > 0) parts.push(remaining.slice(0, match.index));
    parts.push(<strong key={key++}>{match[0]}</strong>);
    remaining = remaining.slice(match.index + match[0].length);
  }

  return <>{parts}</>;
}
