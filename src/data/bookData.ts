import ep01 from '../content/chapters/01.txt?raw';
import ep02 from '../content/chapters/02.txt?raw';
import ep03 from '../content/chapters/03.txt?raw';
import ep04 from '../content/chapters/04.txt?raw';
import ep05 from '../content/chapters/05.txt?raw';
import ep06 from '../content/chapters/06.txt?raw';
import ep07 from '../content/chapters/07.txt?raw';
import ep08 from '../content/chapters/08.txt?raw';
import ep09 from '../content/chapters/09.txt?raw';
import ep10 from '../content/chapters/10.txt?raw';
import ep11 from '../content/chapters/11.txt?raw';
import ep12 from '../content/chapters/12.txt?raw';
import ep13 from '../content/chapters/13.txt?raw';
import ep14 from '../content/chapters/14.txt?raw';
import ep15 from '../content/chapters/15.txt?raw';
import ep16 from '../content/chapters/16.txt?raw';
import ep17 from '../content/chapters/17.txt?raw';

export interface EpisodeData {
  id: number;
  partNumber: number;
  partTitle: string;
  title: string;
  seasonLabel: string;
  wordCount: number;
  content: string;
}

export interface AudiobookPartInfo {
  partNumber: number;
  title: string;
  partLabel: string;
  coverImage: string;
  scriptPath: string;
  episodeIds: number[];
  wordCount: number;
}

export const MARKETING_COVER_IMAGE = '/src/assets/images/marketing_cover_1796573731803.jpg';

const countWords = (text: string): number =>
  text.trim().split(/\s+/).filter(Boolean).length;

const rawEpisodes: Array<{
  id: number;
  partNumber: number;
  partTitle: string;
  seasonLabel: string;
  title: string;
  content: string;
}> = [
  { id: 1, partNumber: 1, partTitle: 'Part I: The Blue Hour', seasonLabel: 'Season One · Episode 1', title: 'A Song for the Rain', content: ep01 },
  { id: 2, partNumber: 1, partTitle: 'Part I: The Blue Hour', seasonLabel: 'Season One · Episode 2', title: 'The Morning After the Night Before', content: ep02 },
  { id: 3, partNumber: 1, partTitle: 'Part I: The Blue Hour', seasonLabel: 'Season One · Episode 3', title: 'Sunday Lunch', content: ep03 },
  { id: 4, partNumber: 1, partTitle: 'Part I: The Blue Hour', seasonLabel: 'Season One · Episode 4', title: 'Daylight', content: ep04 },
  { id: 5, partNumber: 2, partTitle: 'Part II: Rooms That Lock', seasonLabel: 'Season One · Episode 5', title: 'A Room With a Door That Locks', content: ep05 },
  { id: 6, partNumber: 2, partTitle: 'Part II: Rooms That Lock', seasonLabel: 'Season One · Episode 6', title: 'Nwanne', content: ep06 },
  { id: 7, partNumber: 2, partTitle: 'Part II: Rooms That Lock', seasonLabel: 'Season One · Episode 7', title: 'The Bell Boy', content: ep07 },
  { id: 8, partNumber: 2, partTitle: 'Part II: Rooms That Lock', seasonLabel: 'Season One · Episode 8', title: 'The Elgar', content: ep08 },
  { id: 9, partNumber: 3, partTitle: 'Part III: Three Forks', seasonLabel: 'Season One · Episode 9', title: 'Whispers', content: ep09 },
  { id: 10, partNumber: 3, partTitle: 'Part III: Three Forks', seasonLabel: 'Season One · Episode 10', title: 'A Thousand Tuesdays', content: ep10 },
  { id: 11, partNumber: 3, partTitle: 'Part III: Three Forks', seasonLabel: 'Season One · Episode 11', title: 'Three Forks', content: ep11 },
  { id: 12, partNumber: 3, partTitle: 'Part III: Three Forks', seasonLabel: 'Season One · Episode 12', title: 'After the Door Closes', content: ep12 },
  { id: 13, partNumber: 4, partTitle: 'Part IV: The Open Window', seasonLabel: 'Season One · Episode 13', title: 'The Man at the Table', content: ep13 },
  { id: 14, partNumber: 4, partTitle: 'Part IV: The Open Window', seasonLabel: 'Season Two · Episode 14', title: 'A Bad Turkey', content: ep14 },
  { id: 15, partNumber: 4, partTitle: 'Part IV: The Open Window', seasonLabel: 'Season Two · Episode 15', title: 'December Fifteenth', content: ep15 },
  { id: 16, partNumber: 4, partTitle: 'Part IV: The Open Window', seasonLabel: 'Season Two · Episode 16', title: 'The Open Window', content: ep16 },
  { id: 17, partNumber: 4, partTitle: 'Part IV: The Open Window', seasonLabel: 'Season Two · Episode 17', title: 'The Letters', content: ep17 },
];

export const EPISODES: EpisodeData[] = rawEpisodes.map((ep) => ({
  ...ep,
  wordCount: countWords(ep.content),
}));

export const TOTAL_BOOK_WORDS = EPISODES.reduce((sum, ep) => sum + ep.wordCount, 0);

const PART_COVERS: Record<number, string> = {
  1: '/src/assets/images/audiobook_part_1_1796573731665.jpg',
  2: '/src/assets/images/audiobook_part_2_1796573732228.jpg',
  3: '/src/assets/images/audiobook_part_3_1796573733176.jpg',
  4: '/src/assets/images/audiobook_part_4_1796573733265.jpg',
};

export const AUDIOBOOK_PARTS: AudiobookPartInfo[] = [1, 2, 3, 4].map((partNum) => {
  const eps = EPISODES.filter((e) => e.partNumber === partNum);
  return {
    partNumber: partNum,
    title: `The Last of You Audiobook-part ${partNum}`,
    partLabel: eps[0]?.partTitle ?? `Part ${partNum}`,
    coverImage: PART_COVERS[partNum],
    scriptPath: `YouTube/Audiobooks/parts/The Last of You Audiobook-part ${partNum}.txt`,
    episodeIds: eps.map((e) => e.id),
    wordCount: eps.reduce((sum, e) => sum + e.wordCount, 0),
  };
});
