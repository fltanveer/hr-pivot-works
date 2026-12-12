import type { ReactNode } from "react";
import { Box, Cylinder, Iso, Path3, Pawn, Ring, Tile } from "./iso";

/**
 * Spot illustrations. Each is a small scene on the same plate, built from
 * the same kit as the hero, with the accent on the one detail that carries
 * the meaning.
 */
export type SpotName =
  | "listen"
  | "assess"
  | "workflow"
  | "lead"
  | "implement"
  | "growth";

const Plate = () => <Box x={-78} y={-78} z={-8} w={156} d={156} h={8} />;

const SCENES: Record<SpotName, ReactNode> = {
  // Two people, a small table, and the confidential circle around them.
  listen: (
    <>
      <Plate />
      <Ring x={0} y={0} r={56} dash accent />
      <Pawn x={-4} y={-38} />
      <Cylinder x={0} y={0} r={13} h={12} accent />
      <Pawn x={4} y={40} />
    </>
  ),
  // The floor plan of the business, with the one issue that stands out.
  assess: (
    <>
      <Plate />
      {[-54, -14, 26].map((x) => [-54, -14, 26].map((y) => <Tile key={`${x}${y}`} x={x} y={y} w={30} d={30} dash />))}
      <Box x={-14} y={-14} w={30} d={30} h={26} accent />
      <Pawn x={44} y={46} />
    </>
  ),
  // A tangled stack on one side, a tidy one on the other, a task in transit.
  workflow: (
    <>
      <Plate />
      <Box x={22} y={-60} w={30} d={30} h={14} />
      <Box x={22} y={-60} z={14} w={30} d={30} h={14} />
      <Box x={22} y={-60} z={28} w={30} d={30} h={14} />
      <Path3 pts={[[-30, 44, 0], [-30, -8, 0], [22, -8, 0]]} dash accent />
      <Box x={-38} y={-18} w={18} d={18} h={18} accent />
      <Box x={-56} y={30} w={34} d={26} h={16} />
      <Box x={-48} y={38} z={16} w={30} d={22} h={12} />
      <Box x={-12} y={42} w={22} d={24} h={24} />
    </>
  ),
  // One person out in front, the team following, a path ahead.
  lead: (
    <>
      <Plate />
      <Path3 pts={[[10, 20, 0], [10, -64, 0]]} dash accent />
      <Pawn x={10} y={-20} accent h={30} r={9} />
      <Pawn x={-30} y={28} />
      <Pawn x={10} y={40} />
      <Pawn x={48} y={30} />
    </>
  ),
  // Working alongside: two people building the same stack.
  implement: (
    <>
      <Plate />
      <Pawn x={-6} y={-48} />
      <Box x={-22} y={-22} w={44} d={44} h={18} />
      <Box x={-16} y={-16} z={18} w={32} d={32} h={16} />
      <Box x={-10} y={-10} z={34} w={20} d={20} h={14} accent />
      <Pawn x={50} y={34} />
    </>
  ),
  // Steps that rise, with someone on the top one.
  growth: (
    <>
      <Plate />
      <Box x={-46} y={-56} w={92} d={36} h={48} />
      <Pawn x={0} y={-38} z={48} accent />
      <Box x={-46} y={-20} w={92} d={36} h={30} />
      <Box x={-46} y={16} w={92} d={36} h={14} />
    </>
  ),
};

export function Spot({
  name,
  className = "",
  onNavy,
  draw = true,
  title,
}: {
  name: SpotName;
  className?: string;
  onNavy?: boolean;
  draw?: boolean;
  title?: string;
}) {
  return (
    <Iso viewBox="-140 -118 280 216" ox={0} oy={0} className={`${onNavy ? "on-navy" : ""} ${className}`} draw={draw} title={title}>
      <g className="iso-float">{SCENES[name]}</g>
    </Iso>
  );
}
