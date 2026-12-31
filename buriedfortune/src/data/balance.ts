/** Global tuning knobs. Per-item numbers live in the other data files. */
export const BALANCE = {
  startMoney: 40,
  /** Pawn shop pays this share of the market value. */
  pawnRate: 0.82,
  /** ...and this share of the cautious estimate when an item is not appraised. */
  pawnUnappraisedRate: 0.72,
  appraisalFeeRate: 0.05,
  appraisalFeeMin: 12,
  auctionFeeRate: 0.08,
  auctionRange: [0.72, 1.75] as [number, number],
  restoreCostRate: 0.1,
  restoreCostMin: 10,
  marketMin: 0.6,
  marketMax: 1.7,
  marketHistory: 14,
  lanternSeconds: 60,
  stamina: { max: 100, regen: 13, exhaustedSlowdown: 2.4 },
  player: { speed: 3.9, climb: 1.9, climbGloves: 2.9, reach: 1.7, detectSpeed: 0.62 },
  /** Extra stroke resistance per metre of depth. */
  depthResistance: 0.13,
  beyondMaxDepthFactor: 0.12,
};
