import { HeroFigure } from "./HeroFigure";
import { Iso, Path3, Ring, pt, type V3 } from "./iso";
import {
  Armchair, Desk, Drum, Fill, Letter, Mark, Move, Person, Plant, Slab, Solid, TextLines, Tree, Windows,
  along, bubble, disc, rr, type P2,
} from "./solids";

/**
 * One scene per page. Each shows a real object whose working is the idea of
 * that page, with the accent on the part that carries the meaning and one
 * slow loop that demonstrates it. Draw back (low x + y) to front.
 */

/** The base every scene stands on. */
function Ground({ size = 300 }: { size?: number }) {
  const s = size / 2;
  return (
    <g>
      <path d={`M${rr(-s, -s, size, size, 22).map(([x, y]) => pt(x + 14, y + 14, -34).join(" ")).join("L")}Z`} className="iso-shadow" />
      <Slab x={-s} y={-s} z={-14} w={size} d={size} h={14} r={20} />
      <Mark axis="z" at={0} tone="faint" close pts={rr(-s + 9, -s + 9, size - 18, size - 18, 13)} />
    </g>
  );
}

/** Where a moving thing is heading: a flat marker on the floor. */
const Puck = ({ x, y }: { x: number; y: number }) => <Fill axis="z" at={0.5} pts={disc(x, y, 7)} tone="accent" />;

/* ---------- Services: one advisor, every room of the business ---------- */
const ROUTE: V3[] = [[75, 140, 0], [75, 26, 0], [26, 26, 0], [26, -26, 0], [66, -26, 0], [26, -26, 0], [-26, -26, 0], [26, -26, 0], [26, 26, 0], [-40, 26, 0], [-40, 60, 0], [-40, 26, 0], [75, 26, 0], [75, 140, 0]];
const office = (
  <>
    <Ground />
    {/* Outer walls, with a window and the whiteboard */}
    <Slab x={-138} y={-138} w={8} d={276} h={66} r={2} />
    <Slab x={-130} y={-138} w={268} d={8} h={66} r={2} />
    <Windows axis="y" at={-130} u={36} v={22} cols={3} rows={1} w={24} h={30} gu={6} gv={0} />
    <Windows axis="x" at={-130} u={26} v={22} cols={3} rows={1} w={24} h={30} gu={6} gv={0} />
    <Fill axis="y" at={-130} pts={rr(-104, 20, 66, 36, 3)} tone="top" />
    <Mark axis="y" at={-130} tone="accent" width={2.4} pts={[[-96, 28], [-82, 36], [-70, 33], [-48, 48]]} />
    {/* The route through the rooms */}
    <Path3 pts={[[75, 140, 0], [75, 26, 0], [-40, 26, 0], [-40, 60, 0]]} dash accent />
    <Path3 pts={[[26, 26, 0], [26, -26, 0]]} dash accent />
    <Path3 pts={[[-26, -26, 0], [66, -26, 0]]} dash accent />
    <Move id="office" dur={16} ease="linear" keys={along(ROUTE, 0, 100)}>
      <Puck x={75} y={140} />
    </Move>
    {/* Meeting room */}
    <Person x={-92} y={-96} s={0.9} />
    <Drum x={-70} y={-70} r={22} h={20} />
    <Person x={-38} y={-82} s={0.9} />
    <Person x={-92} y={-38} s={0.9} />
    {/* Half walls leave the doorways open */}
    <Slab x={0} y={-130} w={6} d={78} h={30} r={2} />
    <Slab x={-130} y={0} w={64} d={6} h={30} r={2} />
    {/* AI and workflow */}
    <Desk x={34} y={-112} />
    <Mark axis="y" at={-94} tone="cyan" width={2} pts={[[56, 52], [66, 60], [76, 55], [90, 67]]} />
    <Person x={82} y={-46} s={0.9} />
    {/* Leadership */}
    <Slab x={-120} y={30} w={40} d={74} h={28} r={4} />
    <Slab x={-112} y={44} z={28} w={22} d={16} h={3} r={2} cap="accent-soft" />
    <Person x={-58} y={84} s={0.9} />
    <Plant x={-112} y={124} s={0.95} />
    {/* The advisor */}
    <Person x={110} y={92} s={1.15} accent />
    <Plant x={122} y={24} s={0.95} />
  </>
);

/* ---------- Listening: a confidential conversation ---------- */
const Cloud = ({ at, u, v, w, tail, rows, accent }: { at: number; u: number; v: number; w: number; tail: number; rows: number[]; accent?: boolean }) => (
  <>
    <Solid axis="y" profile={bubble(u, v, w, 42, 10, tail)} at={at} depth={8} cap={accent ? "accent-soft" : "top"} side={accent ? "accent" : "right"} />
    <TextLines axis="y" at={at + 8} u={u + 12} v={v + 13} gap={9} widths={rows} tone="ink" />
  </>
);
const listening = (
  <>
    <Ground />
    {/* Folding screen: the conversation stays in the room */}
    {[-126, -84, -42].map((p) => (
      <Slab key={`l${p}`} x={-134} y={p} w={7} d={40} h={62} r={2} />
    ))}
    {[-126, -84, -42].map((p) => (
      <Slab key={`r${p}`} x={p} y={-134} w={40} d={7} h={62} r={2} />
    ))}
    <Plant x={-104} y={-104} s={1.25} />
    {/* The confidential circle */}
    <Fill axis="z" at={0} pts={disc(14, 14, 100, 48)} tone="left" line={false} />
    <Ring x={14} y={14} r={100} dash accent />
    <Armchair x={-92} y={-12} facing="x">
      <Person x={-52} y={18} z={18} s={1.15} />
    </Armchair>
    <Armchair x={-12} y={-92} facing="y">
      <Person x={18} y={-52} z={18} s={1.15} accent />
    </Armchair>
    {/* Table, two cups and the notes */}
    <Drum x={30} y={30} r={30} h={22} />
    <Slab x={22} y={24} z={22} w={22} d={28} h={2} r={2} />
    <TextLines axis="z" at={24.5} u={26} v={31} gap={6} widths={[14, 14, 9]} tone="accent" />
    <Drum x={16} y={18} z={22} r={5} h={8} cap="accent-soft" />
    <Drum x={46} y={12} z={22} r={5} h={8} cap="accent-soft" />
    <Plant x={-60} y={116} s={0.9} />
    {/* Each speaks in turn */}
    <Move id="say-a" dur={7} keys={[[0, [0, 0, -8], 0], [8, [0, 0, 0], 1], [44, [0, 0, 0], 1], [52, [0, 0, 5], 0], [100, [0, 0, -8], 0]]}>
      <Cloud at={-10} u={-118} v={96} w={78} tail={-62} rows={[34, 54, 46]} />
    </Move>
    <Move id="say-b" dur={7} keys={[[0, [0, 0, -8], 0], [48, [0, 0, -8], 0], [56, [0, 0, 0], 1], [92, [0, 0, 0], 1], [100, [0, 0, 5], 0]]}>
      <Cloud at={-52} u={12} v={100} w={78} tail={22} rows={[46, 54, 28]} accent />
    </Move>
  </>
);

/* ---------- AI and workflow: the repetitive work goes through the machine ---------- */
const GATE_FRONT = 34;
const machine = (
  <>
    <Ground />
    {/* Paper waiting to be dealt with */}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <Slab key={i} x={76 + (i % 2) * 7} y={-112 + ((i * 5) % 9)} z={i * 6} w={46} d={36} h={5} r={2} />
    ))}
    <TextLines axis="z" at={35.5} u={92} v={-102} gap={7} widths={[30, 30, 18]} />
    {/* Belt */}
    <Slab x={-26} y={-140} w={6} d={274} h={12} r={1} />
    <Slab x={20} y={-140} w={6} d={274} h={12} r={1} />
    <Slab x={-32} y={-142} z={10} w={64} d={280} h={8} r={8} />
    {Array.from({ length: 18 }, (_, i) => (
      <Mark key={i} axis="z" at={18} tone="faint" pts={[[-26, -130 + i * 15.4], [26, -130 + i * 15.4]]} />
    ))}
    {/* Inside of the machine */}
    <Fill axis="y" at={GATE_FRONT} pts={[[-30, 18], [30, 18], [30, 58], [-30, 58]]} tone="ink" />
    {/* Papers in, finished work out. Both pass under the front panel. */}
    {[0, 1, 2].map((i) => (
      <Move key={`in${i}`} id={`in-${i}`} dur={9} delay={-i * 3} ease="linear" keys={[[0, [0, 0, 0], 0], [4, [0, 6, 0], 1], [44, [0, 66, 0], 1], [46, [0, 70, 0], 0], [100, [0, 70, 0], 0]]}>
        <Slab x={-17} y={-134} z={18} w={34} d={26} h={3} r={2} />
        <TextLines axis="z" at={21.5} u={-11} v={-127} gap={6} widths={[22, 22, 12]} />
      </Move>
    ))}
    {[0, 1, 2].map((i) => (
      <Move key={`out${i}`} id={`out-${i}`} dur={9} delay={-i * 3} ease="linear" keys={[[0, [0, 0, 0], 0], [46, [0, 0, 0], 0], [50, [0, 8, 0], 1], [94, [0, 82, 0], 1], [100, [0, 90, 0], 0]]}>
        <Slab x={-13} y={16} z={18} w={26} d={26} h={24} r={4} cap="accent-soft" left="accent-soft" right="accent" />
      </Move>
    ))}
    {/* The machine: sides, then the front panel with its opening */}
    <Slab x={-56} y={-34} w={26} d={68} h={62} r={1} />
    <Slab x={30} y={-34} w={26} d={68} h={62} r={1} />
    <Slab x={-60} y={-38} z={58} w={120} d={74} h={58} r={6} />
    <Solid axis="y" profile={rr(-46, 70, 60, 36, 4)} at={36} depth={2} cap="ink" />
    <Mark axis="y" at={38} tone="cyan" width={2} pts={[[-40, 84], [-30, 84], [-24, 98], [-16, 76], [-10, 88], [8, 88]]} />
    <Fill axis="y" at={36} pts={disc(30, 96, 6)} tone="accent" />
    <Fill axis="y" at={36} pts={disc(46, 96, 6)} tone="top" />
    <TextLines axis="y" at={36} u={24} v={74} gap={6} widths={[28, 28]} tone="ink" />
    {[0, 1, 2, 3].map((i) => (
      <Mark key={i} axis="x" at={60} pts={[[-24, 72 + i * 8], [20, 72 + i * 8]]} tone="ink" />
    ))}
    <Slab x={-20} y={-20} z={116} w={40} d={32} h={6} r={4} />
    <Fill axis="z" at={122} pts={disc(0, -4, 10)} tone="accent-soft" />
    {/* People stay in charge of it */}
    <Person x={-100} y={62} s={1.15} />
    <Slab x={86} y={30} w={30} d={26} h={34} r={4} />
    <Slab x={88} y={32} z={34} w={26} d={22} h={3} r={2} cap="accent-soft" />
    <Person x={122} y={78} s={1.2} />
  </>
);

/* ---------- Business and leadership: a way through the maze ---------- */
// W walls on a 5 x 5 maze, written out as rows. Walls are thin, corridors wide.
const MAZE = [
  "###########",
  "#...#.....#",
  "###.#.###.#",
  "#.#.#.#...#",
  "#.#.#.#.###",
  "#...#.#...#",
  "#.###.###.#",
  "#...#...#.#",
  "###.###.#.#",
  "#.........#",
  "#####.#####",
];
const WALL = 8;
const LANE = 39;
const edge = (i: number) => -121.5 + Math.floor(i / 2) * (WALL + LANE) + (i % 2) * WALL;
const span = (i: number) => (i % 2 ? LANE : WALL);
const isWall = (c: number, r: number) => MAZE[r]?.[c] === "#";
const mid = (c: number, r: number): V3 => [edge(c) + span(c) / 2, edge(r) + span(r) / 2, 0];
// Walks the maze from the gate to the flag, so the route is always a true solution.
const SOLUTION: V3[] = (() => {
  const goal = [1, 1];
  const queue: number[][][] = [[[5, 10]]];
  const seen = new Set(["5,10"]);
  while (queue.length) {
    const path = queue.shift()!;
    const [c, r] = path[path.length - 1];
    if (c === goal[0] && r === goal[1]) return path.map(([a, b]) => mid(a, b));
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const k = `${c + dc},${r + dr}`;
      if (MAZE[r + dr]?.[c + dc] === "." && !seen.has(k)) {
        seen.add(k);
        queue.push([...path, [c + dc, r + dr]]);
      }
    }
  }
  return [];
})();
const MAZE_H = 24;
const CELLS = MAZE.flatMap((row, r) => [...row].map((_, c) => [c, r])).sort((a, b) => a[0] + a[1] - b[0] - b[1]);
const maze = (
  <>
    <Ground />
    <Path3 pts={[[SOLUTION[0][0], 146, 0], ...SOLUTION]} dash accent />
    <Move id="maze" dur={14} ease="linear" keys={[...along(SOLUTION, 4, 84), [100, SOLUTION[SOLUTION.length - 1].map((v, i) => v - SOLUTION[0][i]) as V3]]}>
      <Puck x={SOLUTION[0][0]} y={SOLUTION[0][1]} />
    </Move>
    {CELLS.map(([c, r]) => {
      const x = edge(c);
      const y = edge(r);
      const x1 = x + span(c);
      const y1 = y + span(r);
      const key = `${c}-${r}`;
      if (c === 1 && r === 1)
        return (
          <g key={key}>
            <Mark axis="y" at={y + 18} pts={[[x + 18, 0], [x + 18, 92]]} width={2.4} />
            <Fill axis="y" at={y + 18} pts={[[x + 18, 92], [x + 62, 80], [x + 18, 64]]} tone="accent-soft" />
          </g>
        );
      if (!isWall(c, r)) return null;
      return (
        <g key={key}>
          {!isWall(c, r + 1) && <Fill axis="y" at={y1} pts={[[x, 0], [x1, 0], [x1, MAZE_H], [x, MAZE_H]]} tone="left" line={false} />}
          {!isWall(c + 1, r) && <Fill axis="x" at={x1} pts={[[y, 0], [y1, 0], [y1, MAZE_H], [y, MAZE_H]]} tone="right" line={false} />}
          <Fill axis="z" at={MAZE_H} pts={[[x, y], [x1 + 0.4, y], [x1 + 0.4, y1 + 0.4], [x, y1 + 0.4]]} tone="top" line={false} />
          {!isWall(c, r - 1) && <Mark axis="z" at={MAZE_H} pts={[[x, y], [x1, y]]} />}
          {!isWall(c - 1, r) && <Mark axis="z" at={MAZE_H} pts={[[x, y], [x, y1]]} />}
          {!isWall(c, r + 1) && (
            <>
              <Mark axis="z" at={MAZE_H} pts={[[x, y1], [x1, y1]]} />
              <Mark axis="z" at={0} pts={[[x, y1], [x1, y1]]} />
            </>
          )}
          {!isWall(c + 1, r) && (
            <>
              <Mark axis="z" at={MAZE_H} pts={[[x1, y], [x1, y1]]} />
              <Mark axis="z" at={0} pts={[[x1, y], [x1, y1]]} />
            </>
          )}
          {!isWall(c, r + 1) && !isWall(c - 1, r) && <Mark axis="y" at={y1} pts={[[x, 0], [x, MAZE_H]]} />}
          {!isWall(c, r + 1) && !isWall(c + 1, r) && <Mark axis="y" at={y1} pts={[[x1, 0], [x1, MAZE_H]]} />}
          {!isWall(c + 1, r) && !isWall(c, r - 1) && <Mark axis="x" at={x1} pts={[[y, 0], [y, MAZE_H]]} />}
        </g>
      );
    })}
    {/* The owner and the adviser at the way in */}
    <Person x={-34} y={140} s={1.1} />
    <Person x={36} y={140} s={1.1} accent />
  </>
);

/* ---------- People and workforce: the right person in the right place ---------- */
const STEP = 100;
const Seat = ({ x, y, open }: { x: number; y: number; open?: boolean }) =>
  open ? (
    <>
      <Fill axis="z" at={0} pts={rr(x - 29, y - 29, 58, 58, 10)} tone="left" line={false} />
      <Mark axis="z" at={0} pts={rr(x - 29, y - 29, 58, 58, 10)} close dash tone="accent" />
    </>
  ) : (
    <Slab x={x - 29} y={y - 29} w={58} d={58} h={12} r={10} />
  );
const people = (
  <>
    <Ground />
    {[[-STEP, 0], [0, -STEP]].map(([x, y]) => (
      <Path3 key={`${x}${y}`} pts={[[-STEP, -STEP, 0], [x, y, 0]]} />
    ))}
    <Path3 pts={[[-STEP, 0, 0], [-STEP, STEP, 0]]} />
    <Path3 pts={[[0, -STEP, 0], [STEP, -STEP, 0]]} />
    <Path3 pts={[[-STEP, 0, 0], [0, 0, 0]]} dash accent />
    <Path3 pts={[[0, -STEP, 0], [0, 0, 0]]} dash accent />
    <Path3 pts={[[STEP, STEP, 0], [STEP, 0, 0], [30, 0, 0]]} dash accent />
    <Slab x={-STEP - 32} y={-STEP - 32} w={64} d={64} h={26} r={10} />
    <Person x={-STEP} y={-STEP} z={26} s={1.25} />
    <Seat x={0} y={-STEP} />
    <Person x={0} y={-STEP} z={12} s={1.1} />
    <Seat x={-STEP} y={0} />
    <Person x={-STEP} y={0} z={12} s={1.1} />
    <Seat x={STEP} y={-STEP} />
    <Person x={STEP} y={-STEP} z={12} s={1.1} />
    <Seat x={-STEP} y={STEP} />
    <Person x={-STEP} y={STEP} z={12} s={1.1} />
    <Seat x={0} y={0} open />
    {/* The job description waits beside the new starter */}
    <Slab x={6} y={74} w={34} d={48} h={4} r={3} />
    <Fill axis="z" at={4} pts={rr(14, 70, 18, 8, 2)} tone="accent-soft" />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <Mark axis="z" at={4} tone="accent" width={2} pts={[[11, 89 + i * 11], [14, 92 + i * 11], [19, 86 + i * 11]]} />
        <Mark axis="z" at={4} tone="faint" pts={[[23, 89 + i * 11], [35, 89 + i * 11]]} />
      </g>
    ))}
    <Move id="hire" dur={8} keys={[[0, [0, 0, 0], 0], [6, [0, 0, 0], 1], [18, [0, 0, 0], 1], [36, [0, -STEP, 0], 1], [54, [-STEP, -STEP, 0], 1], [94, [-STEP, -STEP, 0], 1], [100, [-STEP, -STEP, 0], 0]]}>
      <Person x={STEP} y={STEP} s={1.2} accent />
    </Move>
  </>
);

/* ---------- Coaching: a leader, a plan on the board, a team ---------- */
const coaching = (
  <>
    <Ground />
    <Tree x={-124} y={-118} s={1.15} />
    {/* Board on its stand */}
    <Slab x={-74} y={-112} w={6} d={30} h={6} r={2} />
    <Slab x={54} y={-112} w={6} d={30} h={6} r={2} />
    <Slab x={-74} y={-100} z={6} w={6} d={6} h={34} r={1} />
    <Slab x={54} y={-100} z={6} w={6} d={6} h={34} r={1} />
    <Solid axis="y" profile={rr(-88, 32, 162, 94, 6)} at={-100} depth={7} />
    <Mark axis="y" at={-93} pts={[[-74, 112], [-74, 46], [60, 46]]} />
    {[0, 1, 2, 3, 4].map((i) => (
      <Fill key={i} axis="y" at={-93} pts={rr(-64 + i * 24, 46, 14, 12 + i * 9, 1)} tone={i === 4 ? "accent-soft" : "left"} />
    ))}
    <path d={`M${([[-66, 68], [-40, 78], [-16, 76], [10, 94], [44, 112]] as P2[]).map(([u, v]) => pt(u, -93, v).join(" ")).join("L")}`} pathLength={1} className="iso-trace" />
    <path d={`M${([[32, 113], [45, 113], [43, 100]] as P2[]).map(([u, v]) => pt(u, -93, v).join(" ")).join("L")}`} className="iso-trace-tip" />
    <Slab x={-40} y={-93} z={32} w={50} d={6} h={3} r={1} />
    {/* The leader */}
    <Drum x={104} y={-72} r={24} h={8} />
    <Person x={104} y={-72} z={8} s={1.3} accent />
    <Fill axis="z" at={0} pts={disc(10, 46, 82, 44)} tone="left" line={false} />
    <Mark axis="z" at={0} tone="faint" close pts={disc(10, 46, 82, 44)} />
    {/* The team, on stools, facing the board */}
    {([[-74, 14], [66, 6], [-22, 64], [54, 76]] as P2[]).map(([x, y], i) => (
      <g key={i}>
        <Drum x={x} y={y} r={17} h={18} />
        <Move id={`team-${i}`} dur={6} delay={i * 0.35} keys={[[0, [0, 0, 0]], [50, [0, 0, 0]], [58, [0, 0, 7]], [66, [0, 0, 0]], [100, [0, 0, 0]]]}>
          <Person x={x} y={y} z={18} s={1.08} />
        </Move>
      </g>
    ))}
    <Plant x={-122} y={92} s={1.05} />
  </>
);

/* ---------- Ownership: the key changes hands ---------- */
// The bow is a circle; the blade leaves it on the right.
const KEY_SHAPE: P2[] = [...disc(0, 0, 17, 28).slice(1, 28), [27, -4], [27, -14], [34, -14], [34, -8], [39, -8], [39, -15], [47, -15], [47, 4]];
const ownership = (
  <>
    <Ground />
    <Tree x={-112} y={-112} s={1.2} />
    <Tree x={-78} y={-124} s={0.9} />
    {/* The larger house */}
    <Slab x={-24} y={-132} w={92} d={84} h={128} r={3} />
    <Windows axis="y" at={-48} u={-14} v={42} cols={4} rows={4} w={13} h={14} gu={7} gv={6} lit={[2, 5, 11]} />
    <Windows axis="x" at={68} u={-122} v={20} cols={3} rows={5} w={16} h={14} gu={9} gv={6} lit={[4, 9]} />
    <Solid axis="y" profile={rr(8, 0, 28, 30, 1)} at={-48} depth={2} cap="ink" />
    <Slab x={-30} y={-50} z={31} w={104} d={14} h={4} r={2} />
    <Slab x={-6} y={-112} z={128} w={34} d={30} h={14} r={3} />
    {/* The business the founder built */}
    <Slab x={-134} y={-44} w={74} d={88} h={62} r={3} />
    <Slab x={-139} y={-49} z={62} w={84} d={98} h={6} r={4} />
    <Windows axis="x" at={-60} u={8} v={20} cols={1} rows={1} w={26} h={26} gu={0} gv={0} lit={[0]} />
    <Solid axis="x" profile={rr(-30, 0, 26, 40, 1)} at={-60} depth={2} cap="ink" />
    <Windows axis="y" at={44} u={-122} v={22} cols={2} rows={1} w={20} h={24} gu={10} gv={0} />
    {/* Founder and successor */}
    <Person x={-38} y={112} s={1.35} />
    <Person x={112} y={-38} s={1.35} />
    <Fill axis="z" at={0} pts={disc(58, 58, 44, 36)} tone="left" line={false} />
    <Ring x={58} y={58} r={44} dash accent />
    <Move id="key" dur={7} keys={[[0, [0, 0, 0]], [14, [0, 0, 0]], [34, [40, -40, 18]], [54, [80, -80, 0]], [66, [80, -80, 0]], [82, [40, -40, 18]], [100, [0, 0, 0]]]}>
      <Solid axis="y" profile={KEY_SHAPE.map(([u, v]): P2 => [u * 1.15 - 4, v * 1.15 + 34])} at={62} depth={8} cap="accent-soft" side="accent" />
      <Fill axis="y" at={70} pts={disc(-6, 34, 8, 20)} tone="top" />
    </Move>
  </>
);

/* ---------- Immigration and global workforce ---------- */
const GR = 84;
const GC: P2 = [0, -112];
const VIEW = { lon: -38, lat: 22 };
const rad = Math.PI / 180;
/** Longitude and latitude to the drawing, with the far side pulled to the rim. */
function geo([lon, lat]: P2, lift = 1): { p: P2; front: boolean } {
  const l = (lon - VIEW.lon) * rad;
  const a = lat * rad;
  const t = VIEW.lat * rad;
  let x = Math.cos(a) * Math.sin(l);
  let y = Math.cos(t) * Math.sin(a) - Math.sin(t) * Math.cos(a) * Math.cos(l);
  const front = Math.sin(t) * Math.sin(a) + Math.cos(t) * Math.cos(a) * Math.cos(l) >= 0;
  if (!front) {
    const m = Math.hypot(x, y) || 1;
    x /= m;
    y /= m;
  }
  return { p: [Math.round((GC[0] + x * GR * lift) * 10) / 10, Math.round((GC[1] - y * GR * lift) * 10) / 10], front };
}
const geoLine = (pts: P2[]) => {
  let d = "";
  let pen = false;
  pts.forEach((g) => {
    const { p, front } = geo(g);
    if (front) d += `${pen ? "L" : "M"}${p.join(" ")}`;
    pen = front;
  });
  return d;
};
const range = (a: number, b: number, s: number) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
// Coarse coastlines: enough to recognise at this size.
const LAND: P2[][] = [
  [[-166, 66], [-140, 70], [-110, 73], [-85, 72], [-80, 63], [-94, 59], [-82, 52], [-78, 60], [-64, 60], [-56, 52], [-66, 45], [-74, 40], [-81, 31], [-81, 25], [-90, 30], [-97, 26], [-97, 19], [-88, 21], [-84, 10], [-79, 8], [-95, 15], [-106, 22], [-115, 31], [-124, 41], [-125, 50], [-140, 60]],
  [[-79, 8], [-72, 12], [-61, 10], [-50, 1], [-35, -6], [-39, -16], [-48, -26], [-58, -36], [-66, -46], [-70, -54], [-75, -48], [-71, -30], [-71, -18], [-81, -6]],
  [[-52, 61], [-42, 60], [-22, 70], [-20, 80], [-45, 83], [-65, 77], [-54, 69]],
  [[-17, 15], [-16, 24], [-9, 32], [-5, 36], [10, 37], [20, 32], [32, 31], [43, 12], [51, 11], [40, -5], [40, -16], [32, -28], [20, -35], [13, -20], [9, 2], [-4, 5], [-13, 9]],
  [[-9, 37], [-9, 43], [-1, 45], [-4, 48], [3, 51], [9, 55], [11, 59], [5, 61], [14, 68], [26, 71], [42, 67], [60, 68], [60, 45], [48, 42], [36, 37], [26, 39], [19, 41], [13, 45], [12, 42], [3, 43], [0, 38]],
  [[-6, 50], [1, 51], [0, 54], [-3, 58], [-6, 57], [-3, 54]],
];
const PINS: P2[] = [[-74, 41], [-47, -22], [1, 51], [8, 8]];
const hop = (a: P2, b: P2, rise: number) => {
  const p = geo(a).p;
  const q = geo(b).p;
  const m: P2 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const out = Math.hypot(m[0] - GC[0], m[1] - GC[1]) || 1;
  return `M${p.join(" ")}Q${(m[0] + ((m[0] - GC[0]) / out) * rise).toFixed(1)} ${(m[1] + ((m[1] - GC[1]) / out) * rise).toFixed(1)} ${q.join(" ")}`;
};
const globe = (
  <>
    <Ground />
    <Tree x={-120} y={-64} s={1} />
    <Tree x={-64} y={-122} s={1.15} />
    <Drum x={0} y={0} r={50} h={10} />
    <Drum x={0} y={0} z={10} r={20} h={12} />
    {/* Meridian arm */}
    <path d={`M0 ${GC[1] + GR + 11}A${GR + 11} ${GR + 11} 0 0 0 ${(GR + 11) * 0.5} ${GC[1] - (GR + 11) * 0.866}`} className="iso-arm" />
    <circle cx={GC[0]} cy={GC[1]} r={GR} className="face f-top" />
    <g>
      {LAND.map((shape, i) => (
        <g key={i}>
          <path d={`M${shape.map((g) => geo(g).p.join(" ")).join("L")}Z`} className="face f-right" />
          <path d={`M${shape.map((g) => geo(g).p.join(" ")).join("L")}Z`} pathLength={1} className="ln iso-thin" />
        </g>
      ))}
      {range(-150, 180, 30).map((lon) => (
        <path key={`m${lon}`} d={geoLine(range(-80, 80, 8).map((lat): P2 => [lon, lat]))} className="ln ln-faint iso-thin" pathLength={1} />
      ))}
      {[-30, 0, 30, 60].map((lat) => (
        <path key={`p${lat}`} d={geoLine(range(VIEW.lon - 90, VIEW.lon + 90, 6).map((lon): P2 => [lon, lat]))} className="ln ln-faint iso-thin" pathLength={1} />
      ))}
    </g>
    <circle cx={GC[0]} cy={GC[1]} r={GR} pathLength={1} className="ln" />
    {[hop(PINS[0], PINS[2], 34), hop(PINS[0], PINS[1], 26), hop(PINS[1], PINS[3], 22)].map((d) => (
      <path key={d} d={d} className="ln ln-dash ln-accent iso-route" />
    ))}
    {PINS.map((g, i) => {
      const [x, y] = geo(g).p;
      const d = `M${x} ${y}C${x - 3} ${y - 8} ${x - 9} ${y - 12} ${x - 9} ${y - 19}A9 9 0 0 1 ${x + 9} ${y - 19}C${x + 9} ${y - 12} ${x + 3} ${y - 8} ${x} ${y}Z`;
      return (
        <g key={i} className="iso-pin" style={{ animationDelay: `${i * 0.5}s` }}>
          <path d={d} className="face f-accent" />
          <path d={d} pathLength={1} className="ln" />
          <circle cx={x} cy={y - 19} r={3.2} className="face f-top" />
        </g>
      );
    })}
    {/* The team, wherever they are */}
    <Person x={-104} y={62} s={1.2} />
    <Person x={-58} y={96} s={1.2} />
    <Person x={84} y={-84} s={1.2} />
    <Person x={112} y={-30} s={1.2} />
    {/* Passport and its stamped page */}
    <Slab x={36} y={64} w={70} d={52} h={3} r={4} />
    <TextLines axis="z" at={3.5} u={74} v={76} gap={9} widths={[24, 24, 24, 14]} />
    <Slab x={22} y={56} z={3} w={46} d={60} h={6} r={4} cap="accent-soft" left="accent-soft" right="accent" />
    <Mark axis="z" at={9.5} pts={disc(45, 80, 11, 24)} close />
    <Mark axis="z" at={9.5} pts={[[34, 80], [56, 80]]} />
    <Mark axis="z" at={9.5} pts={disc(0, 0, 11, 24).map(([u, v]): P2 => [45 + u * 0.45, 80 + v])} close />
    <Mark axis="z" at={9.5} pts={[[33, 102], [57, 102]]} width={2.4} />
  </>
);

/* ---------- How I work: six steps, taken one at a time ---------- */
const RISE = 15;
const TREAD = 43;
const stepY = (i: number) => 129 - (i + 1) * TREAD; // back edge of step i, counting from the front
const sixSteps = (
  <>
    <Ground />
    <Tree x={-116} y={-110} s={1.25} />
    <Plant x={-112} y={-58} s={1.1} />
    {[5, 4, 3, 2, 1, 0].map((i) => (
      <g key={i}>
        <Slab x={-64} y={stepY(i)} w={128} d={TREAD} h={RISE * (i + 1)} r={2} cap={i === 5 ? "accent-soft" : "top"} />
        <Letter axis="x" at={64} u={stepY(i) + TREAD / 2} v={RISE * (i + 1) - 13} size={15}>{`${i + 1}`}</Letter>
        <Mark axis="z" at={RISE * (i + 1)} tone="faint" pts={[[-56, stepY(i) + TREAD - 6], [56, stepY(i) + TREAD - 6]]} />
        {i === 5 && (
          <>
            <Mark axis="y" at={stepY(5) + 14} pts={[[40, 90], [40, 152]]} width={2.4} />
            <Fill axis="y" at={stepY(5) + 14} pts={[[40, 152], [78, 141], [40, 127]]} tone="accent" />
          </>
        )}
      </g>
    ))}
    <Move
      id="climb"
      dur={13}
      keys={[
        [0, [0, 0, 0], 0],
        [4, [0, 0, 0], 1],
        ...[0, 1, 2, 3, 4, 5].flatMap((i): [number, V3, number][] => [
          [10 + i * 13, [0, -i * TREAD, i * RISE], 1],
          ...(i < 5 ? ([[16.5 + i * 13, [0, -(i + 0.55) * TREAD, (i + 1) * RISE + 12], 1], [20 + i * 13, [0, -(i + 1) * TREAD, (i + 1) * RISE], 1]] as [number, V3, number][]) : []),
        ]),
        [95, [0, -5 * TREAD, 5 * RISE], 1],
        [100, [0, -5 * TREAD, 5 * RISE], 0],
      ]}
    >
      <Person x={-14} y={stepY(0) + 20} z={RISE} s={1.15} accent />
    </Move>
    {/* It begins with a conversation */}
    <Person x={-112} y={62} s={1.15} />
    <Person x={-104} y={116} s={1.15} />
    <Person x={112} y={-40} s={1.15} />
    <Slab x={92} y={56} w={40} d={52} h={3} r={3} />
    <TextLines axis="z" at={3.5} u={99} v={66} gap={10} widths={[26, 26, 26, 15]} tone="accent" />
  </>
);

/* ---------- Who I work with: the shop, the family house, the tower ---------- */
const FRONT = -44;
const street = (
  <>
    <Ground />
    {/* Investors and boards */}
    <Slab x={-136} y={-134} w={78} d={90} h={112} r={3} />
    <Windows axis="y" at={FRONT} u={-127} v={40} cols={4} rows={3} w={11} h={15} gu={5.5} gv={7} lit={[1, 6, 8]} />
    <Windows axis="x" at={-58} u={-124} v={66} cols={4} rows={2} w={12} h={14} gu={8} gv={6} />
    <Solid axis="y" profile={rr(-110, 0, 26, 28, 1)} at={FRONT} depth={2} cap="ink" />
    <Slab x={-118} y={-112} z={112} w={30} d={30} h={12} r={3} />
    {/* Family enterprise */}
    <Slab x={-44} y={-126} w={78} d={82} h={46} r={1} />
    <Solid axis="y" profile={[[-51, 44], [41, 44], [-5, 88]]} at={-130} depth={90} />
    <Fill axis="y" at={-40} pts={disc(-5, 60, 7, 20)} tone="accent-soft" />
    <Windows axis="y" at={FRONT} u={-36} v={16} cols={1} rows={1} w={20} h={18} gu={0} gv={0} />
    <Solid axis="y" profile={rr(2, 0, 20, 32, 1)} at={FRONT} depth={2} cap="accent-soft" />
    {/* Founder-led business */}
    <Slab x={50} y={-118} w={84} d={74} h={58} r={3} />
    <Slab x={46} y={-122} z={58} w={92} d={82} h={6} r={3} />
    <Windows axis="y" at={FRONT} u={58} v={10} cols={1} rows={1} w={36} h={26} gu={0} gv={0} lit={[0]} />
    <Solid axis="y" profile={rr(104, 0, 20, 36, 1)} at={FRONT} depth={2} cap="ink" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <Fill
        key={i}
        axis="y"
        at={FRONT}
        pts={[[50 + i * 14, 54], [64 + i * 14, 54], [52 + i * 14, 26], [38 + i * 14, 26]]}
        tone={i % 2 ? "top" : "accent"}
      />
    ))}
    {/* The pavement and the people on it */}
    <Mark axis="z" at={0} tone="faint" pts={[[-138, -10], [138, -10]]} />
    <Path3 pts={[[-97, -42, 0], [-97, 22, 0], [112, 22, 0], [112, -42, 0]]} dash accent />
    <Path3 pts={[[12, -42, 0], [12, 22, 0]]} dash accent />
    <Move id="street" dur={12} ease="linear" keys={along([[-97, -34, 0], [-97, 22, 0], [12, 22, 0], [12, -34, 0], [12, 22, 0], [112, 22, 0], [112, -34, 0], [112, 22, 0], [-97, 22, 0], [-97, -34, 0]], 0, 100)}>
      <Puck x={-97} y={-34} />
    </Move>
    <Tree x={-126} y={92} s={1.1} />
    <Person x={-78} y={58} s={1.2} />
    <Person x={36} y={56} s={1.4} accent />
    <Person x={-8} y={112} s={1.2} />
    <Person x={106} y={62} s={1.2} />
    <Person x={64} y={124} s={1.2} />
  </>
);

/* ---------- Partners: people judgment and technology, made to fit ---------- */
const PW = 138;
const PD = 190;
const knob = (cx: number, cy: number): P2[] =>
  Array.from({ length: 21 }, (_, i) => {
    const t = ((-140 + i * 14) * Math.PI) / 180;
    return [cx - 17 - 22 * Math.cos(t), cy + 22 * Math.sin(t)];
  });
// The two edges share one curve, so the pieces close without a gap.
const SOCKET = knob(0, 0);
const leftPiece: P2[] = [[-PW, -PD / 2], [0, -PD / 2], ...SOCKET, [0, PD / 2], [-PW, PD / 2]];
const rightPiece: P2[] = [[0, -PD / 2], [PW, -PD / 2], [PW, PD / 2], [0, PD / 2], ...SOCKET.slice().reverse()];
const partners = (
  <>
    <path d={`M${rr(-150, -110, 330, 220, 22).map(([x, y]) => pt(x + 14, y + 14, -34).join(" ")).join("L")}Z`} className="iso-shadow" />
    <Solid axis="z" profile={leftPiece} at={-18} depth={18} />
    {/* People judgment */}
    <Plant x={-118} y={-74} s={1.25} />
    <Armchair x={-124} y={-28} facing="x">
      <Person x={-84} y={2} z={18} s={1.15} />
    </Armchair>
    <Person x={-48} y={-70} s={1.2} />
    <Person x={-74} y={70} s={1.2} />
    <Move id="join" dur={7} keys={[[0, [42, 0, 0]], [14, [42, 0, 0]], [34, [0, 0, 0]], [80, [0, 0, 0]], [100, [42, 0, 0]]]}>
      <Solid axis="z" profile={rightPiece} at={-18} depth={18} cap="accent-soft" side="accent" />
      {/* Technology expertise */}
      <Slab x={22} y={-86} w={40} d={36} h={86} r={3} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Fill axis="y" at={-50} pts={rr(27, 10 + i * 18, 30, 13, 2)} tone="ink" />
          <Mark axis="y" at={-50} tone="cyan" width={2} pts={[[32, 16.5 + i * 18], [41 + (i % 2) * 5, 16.5 + i * 18]]} />
        </g>
      ))}
      <Desk x={50} y={-14} />
      <TextLines axis="y" at={4} u={70} v={50} gap={7} widths={[24, 36, 16]} tone="cyan" />
      <Person x={98} y={54} s={1.2} />
    </Move>
  </>
);

/* ---------- From the Field: an open notebook, being written in ---------- */
const PEN = { x: 22, y: 8 };
const pencil = (() => {
  const [tx, ty] = pt(PEN.x, PEN.y, 10);
  const at = (t: number): P2 => [tx + 62 * t, ty - 128 * t];
  const line = (a: number, b: number) => `M${at(a).map((n) => n.toFixed(1)).join(" ")}L${at(b).map((n) => n.toFixed(1)).join(" ")}`;
  return (
    <g>
      <path d={line(0.14, 0.94)} className="iso-pen iso-pen-ink" />
      <path d={line(0.14, 0.94)} className="iso-pen iso-pen-body" />
      <path d={line(0.94, 1)} className="iso-pen iso-pen-ink" />
      <path d={line(0.95, 0.99)} className="iso-pen iso-pen-end" />
      <path d={`M${tx} ${ty}L${(at(0.14)[0] - 6).toFixed(1)} ${(at(0.14)[1] - 3.4).toFixed(1)}L${(at(0.14)[0] + 6).toFixed(1)} ${(at(0.14)[1] + 2.6).toFixed(1)}Z`} className="face f-top" />
      <path d={`M${tx} ${ty}L${(at(0.14)[0] - 6).toFixed(1)} ${(at(0.14)[1] - 3.4).toFixed(1)}L${(at(0.14)[0] + 6).toFixed(1)} ${(at(0.14)[1] + 2.6).toFixed(1)}Z`} pathLength={1} className="ln" />
    </g>
  );
})();
const notebook = (
  <>
    <Ground />
    {/* Earlier pieces, stacked */}
    {[0, 1, 2].map((i) => (
      <Slab key={i} x={-130 + i * 4} y={-132 + i * 3} z={i * 12} w={78} d={56} h={12} r={4} cap={i === 2 ? "accent-soft" : "top"} left={i === 2 ? "accent-soft" : "left"} right={i === 2 ? "accent" : "right"} />
    ))}
    <TextLines axis="z" at={36.5} u={-106} v={-112} gap={10} widths={[48, 30]} tone="ink" />
    {/* Tea */}
    <Drum x={82} y={-92} r={34} h={4} />
    <Drum x={82} y={-92} z={4} r={21} h={32} />
    <Solid axis="y" profile={disc(110, 21, 11, 24)} at={-94} depth={5} />
    <Fill axis="y" at={-89} pts={disc(110, 21, 6, 20)} tone="right" />
    <Fill axis="z" at={36} pts={disc(82, -92, 16.5)} tone="accent-soft" />
    {[0, 1].map((i) => {
      const [x, y] = pt(82, -92, 48);
      return <path key={i} d={`M${x - 7 + i * 14} ${y}q-6 -8 0 -16t0 -16`} className="ln ln-faint iso-steam" style={{ animationDelay: `${i * 1.3}s` }} pathLength={1} />;
    })}
    {/* The notebook */}
    <Slab x={-114} y={-46} w={224} d={150} h={4} r={7} cap="accent" left="accent" right="accent" />
    <Slab x={-108} y={-41} z={4} w={105} d={140} h={7} r={4} />
    <Slab x={-1} y={-41} z={4} w={105} d={140} h={7} r={4} />
    <Fill axis="z" at={11} pts={rr(-96, -28, 80, 46, 3)} tone="left" />
    <Fill axis="z" at={11} pts={disc(-38, -10, 8, 20)} tone="accent-soft" />
    <Fill axis="z" at={11} pts={[[-92, 14], [-72, -12], [-58, 4], [-46, -6], [-24, 14]]} tone="right" />
    <TextLines axis="z" at={11} u={-96} v={34} gap={12} widths={[80, 80, 72, 80, 46]} />
    <Mark axis="z" at={11} pts={[[12, -24], [66, -24]]} width={3} />
    {/* Lines appear under the pencil */}
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${pt(14, 8 + i * 18, 11).join(" ")}L${pt(88, 8 + i * 18, 11).join(" ")}`} pathLength={1} className={`iso-write iso-write-${i}`} />
    ))}
    <TextLines axis="z" at={11} u={14} v={62} gap={13} widths={[74, 50]} />
    <Solid axis="z" profile={[[70, 99], [84, 99], [84, 122], [77, 116], [70, 122]]} at={4} depth={3} cap="accent-soft" side="accent" />
    <Move
      id="write"
      dur={9}
      ease="linear"
      keys={[[0, [-8, 0, 0]], [18, [66, 0, 0]], [24, [-8, 18, 14]], [28, [-8, 18, 0]], [46, [66, 18, 0]], [52, [-8, 36, 14]], [56, [-8, 36, 0]], [74, [66, 36, 0]], [82, [72, 30, 22]], [94, [0, 6, 22]], [100, [-8, 0, 0]]]}
    >
      {pencil}
    </Move>
  </>
);

/* ---------- Testimonials: what people say, held up around one person ---------- */
const Quote = ({ x, y, z, w, rows, accent }: { x: number; y: number; z: number; w: number; rows: number[]; accent?: boolean }) => (
  <>
    <Solid axis="y" profile={bubble(x, z, w, 66, 12, x + w / 2 - 8)} at={y} depth={10} cap={accent ? "accent-soft" : "top"} side={accent ? "accent" : "right"} />
    <Letter axis="y" at={y + 10} u={x + 22} v={z + 18} size={50} tone={accent ? "ink" : "accent"}>
      “
    </Letter>
    <TextLines axis="y" at={y + 10} u={x + 14} v={z + 12} gap={10} widths={rows} tone="ink" />
  </>
);
const testimonials = (
  <>
    <Ground />
    <Person x={-80} y={-80} s={1.2} />
    <Move id="q1" dur={7} keys={[[0, [0, 0, 0]], [12, [0, 0, 9]], [26, [0, 0, 0]], [100, [0, 0, 0]]]}>
      <Quote x={-130} y={-86} z={68} w={102} rows={[58, 74]} />
    </Move>
    <Person x={-108} y={44} s={1.2} />
    <Person x={62} y={-98} s={1.2} />
    <Move id="q2" dur={7} keys={[[0, [0, 0, 0]], [34, [0, 0, 0]], [46, [0, 0, 9]], [60, [0, 0, 0]], [100, [0, 0, 0]]]}>
      <Quote x={20} y={-104} z={72} w={102} rows={[74, 50]} accent />
    </Move>
    <Move id="q3" dur={7} keys={[[0, [0, 0, 0]], [66, [0, 0, 0]], [78, [0, 0, 9]], [92, [0, 0, 0]], [100, [0, 0, 0]]]}>
      <Quote x={-146} y={38} z={72} w={92} rows={[40, 64]} />
    </Move>
    {/* Prue */}
    <Path3 pts={[[-84, 34, 0], [-20, 34, 0]]} dash accent />
    <Path3 pts={[[40, -74, 0], [40, -22, 0]]} dash accent />
    <Drum x={36} y={36} r={54} h={8} />
    <Drum x={36} y={36} z={8} r={38} h={8} cap="accent-soft" />
    <Person x={36} y={36} z={16} s={1.65} accent />
    <Person x={118} y={-18} s={1.2} />
    <Person x={-22} y={122} s={1.2} />
    <Plant x={122} y={72} s={1} />
  </>
);

/* ---------- Contact: pick a day, send a note, get a reply ---------- */
const DAY = { col: 3, row: 1 };
const contact = (
  <>
    <Ground />
    <Tree x={-124} y={-82} s={1.1} />
    <Fill axis="z" at={0} pts={disc(22, 70, 66, 44)} tone="left" line={false} />
    <Ring x={22} y={70} r={66} dash accent />
    {/* The phone: a message, then a reply */}
    <Slab x={-64} y={-104} w={72} d={46} h={8} r={10} />
    <Solid axis="y" profile={rr(-76, 8, 94, 148, 14)} at={-86} depth={10} cap="ink" />
    <Fill axis="y" at={-76} pts={rr(-70, 15, 82, 134, 9)} tone="top" />
    <Mark axis="y" at={-76} width={3} pts={[[-38, 142], [-20, 142]]} />
    <Fill axis="y" at={-76} pts={disc(-58, 128, 6, 20)} tone="accent-soft" />
    <TextLines axis="y" at={-76} u={-46} v={126} gap={6} widths={[26, 40]} />
    <Mark axis="y" at={-76} tone="faint" pts={[[-70, 115], [12, 115]]} />
    <Fill axis="y" at={-76} pts={rr(-62, 22, 66, 12, 6)} tone="left" />
    <Move id="chat-a" dur={8} keys={[[0, [0, 0, -6], 0], [4, [0, 0, -6], 0], [10, [0, 0, 0], 1], [93, [0, 0, 0], 1], [100, [0, 0, 0], 0]]}>
      <Fill axis="y" at={-76} pts={rr(-63, 80, 52, 28, 7)} tone="left" />
      <TextLines axis="y" at={-76} u={-55} v={90} gap={8} widths={[24, 36]} tone="ink" />
    </Move>
    <Move id="chat-b" dur={8} keys={[[0, [0, 0, -6], 0], [58, [0, 0, -6], 0], [65, [0, 0, 0], 1], [93, [0, 0, 0], 1], [100, [0, 0, 0], 0]]}>
      <Fill axis="y" at={-76} pts={rr(-46, 44, 52, 28, 7)} tone="accent-soft" />
      <TextLines axis="y" at={-76} u={-38} v={54} gap={8} widths={[36, 26]} tone="ink" />
    </Move>
    {/* The calendar, with one day chosen */}
    <Solid axis="y" profile={rr(-134, 0, 88, 74, 5)} at={16} depth={10} />
    <Fill axis="y" at={26} pts={rr(-134, 58, 88, 16, 4)} tone="accent" />
    {[-116, -64].map((u) => (
      <Mark key={u} axis="y" at={26} width={3} pts={[[u, 68], [u, 80]]} />
    ))}
    {Array.from({ length: 15 }, (_, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const on = col === DAY.col && row === DAY.row;
      return <Fill key={i} axis="y" at={26} pts={rr(-127 + col * 15.5, 7 + row * 16.5, 12, 12, 2)} tone={on ? "accent-soft" : "left"} />;
    })}
    <Mark axis="y" at={26} width={2.4} pts={[[-78, 30], [-75, 26.5], [-70.5, 33]]} />
    {/* The postbox */}
    <Slab x={106} y={-18} w={14} d={14} h={46} r={3} />
    <Solid
      axis="y"
      profile={[[90, 44], [136, 44], ...Array.from({ length: 17 }, (_, i): P2 => [113 + 23 * Math.cos((i / 16) * Math.PI), 70 + 23 * Math.sin((i / 16) * Math.PI)])]}
      at={-44}
      depth={66}
      cap="accent-soft"
      side="accent"
    />
    <Fill axis="y" at={22} pts={rr(97, 68, 32, 7, 3)} tone="ink" />
    <TextLines axis="y" at={22} u={101} v={54} gap={6} widths={[24]} tone="ink" />
    {/* The visitor and Prue */}
    <Person x={42} y={38} s={1.35} accent />
    <Person x={-14} y={104} s={1.35} />
    <Move id="post" dur={8} keys={[[0, [0, 0, -8], 0], [12, [0, 0, -8], 0], [18, [0, 0, 0], 1], [24, [0, 0, 0], 1], [38, [50, -42, 66], 1], [51, [91, -80, 18], 1], [55, [91, -86, 18], 0], [100, [91, -86, 18], 0]]}>
      <Solid axis="y" profile={rr(4, 42, 36, 25, 2)} at={106} depth={3} />
      <Mark axis="y" at={109} pts={[[5, 66], [22, 52], [39, 66]]} />
      <Fill axis="y" at={109} pts={disc(22, 52, 3.6, 16)} tone="accent" />
    </Move>
    <Plant x={-114} y={112} s={1} />
  </>
);

/* ---------- Page not found: a signpost where the path forks ---------- */
const arrow = (u: number, v: number, w: number, dir: 1 | -1): P2[] =>
  dir === 1 ? [[u, v], [u + w, v], [u + w + 14, v + 12], [u + w, v + 24], [u, v + 24]] : [[u, v], [u - 14, v + 12], [u, v + 24], [u + w, v + 24], [u + w, v]];
const signpost = (
  <>
    <Ground />
    <Tree x={-112} y={-100} s={1.35} />
    <Tree x={-60} y={-124} s={1} />
    <Path3 pts={[[0, 148, 0], [0, 20, 0]]} dash accent />
    <Path3 pts={[[-148, 0, 0], [-34, 0, 0]]} dash />
    <Path3 pts={[[34, 0, 0], [148, 0, 0]]} dash />
    <Drum x={0} y={0} r={26} h={8} />
    <Slab x={-5} y={-5} z={8} w={10} d={10} h={160} r={3} />
    <Solid axis="y" profile={arrow(-34, 130, 84, 1)} at={5} depth={7} cap="accent-soft" side="accent" />
    <TextLines axis="y" at={12} u={-22} v={139} gap={7} widths={[56, 38]} tone="ink" />
    <Move id="sign" dur={6} keys={[[0, [0, 0, 0]], [40, [0, 0, 0]], [50, [-9, 0, 0]], [62, [0, 0, 0]], [100, [0, 0, 0]]]}>
      <Solid axis="y" profile={arrow(-50, 96, 78, -1)} at={5} depth={7} />
      <TextLines axis="y" at={12} u={-42} v={105} gap={7} widths={[54, 32]} tone="ink" />
    </Move>
    <Solid axis="y" profile={arrow(-26, 62, 66, 1)} at={5} depth={7} />
    <TextLines axis="y" at={12} u={-16} v={71} gap={7} widths={[44, 28]} tone="ink" />
    <Person x={34} y={96} s={1.4} accent />
    <Plant x={104} y={-96} s={1.2} />
    <Tree x={-112} y={84} s={1} />
  </>
);

const SCENES = { office, listening, machine, maze, people, coaching, ownership, globe, sixSteps, street, partners, notebook, testimonials, contact, signpost };
export type SceneName = keyof typeof SCENES;

/** A hero scene: it draws in once, then its one working part keeps moving until paused. */
export function HeroScene({ name }: { name: SceneName }) {
  return (
    <HeroFigure>
      <Iso viewBox="-284 -244 568 430" ox={0} oy={0} strokeWidth={1.5} className="w-full">
        {SCENES[name]}
      </Iso>
    </HeroFigure>
  );
}
