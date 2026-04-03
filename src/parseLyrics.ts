import lyricsRaw from '../lyrics.md?raw';

export interface Song {
  title: string;
  lyrics: string;
}

function parse(raw: string): Song[] {
  const blocks = raw.split(/(?=^###\s)/m).filter(s => s.trim());
  return blocks.map(block => {
    const lines = block.split('\n');
    const titleMatch = lines[0].match(/^###\s+\*\*(.+?)\*\*\s*$/);
    const title = titleMatch ? titleMatch[1] : lines[0].replace(/^#+\s*/, '').trim();
    const lyrics = lines.slice(1)
      .join('\n')
      .replace(/  $/gm, '')
      .trim();
    return { title, lyrics };
  });
}

export const songs: Song[] = parse(lyricsRaw);
