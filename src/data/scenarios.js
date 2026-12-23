// Invented aggregate values. No keystrokes, coordinates, or real user data.
export const BASELINE = Object.freeze({avgDwell:120,avgFlight:180,avgVelocity:1.2});
export const SCENARIOS = Object.freeze([
  {id:'similar',label:'Similar profile',profile:Object.freeze({avgDwell:124,avgFlight:170,avgVelocity:1.1})},
  {id:'variance',label:'Moderate variance',profile:Object.freeze({avgDwell:150,avgFlight:225,avgVelocity:0.7})},
  {id:'anomaly',label:'Large deviation',profile:Object.freeze({avgDwell:300,avgFlight:400,avgVelocity:3.0})},
]);
