/**
 * State-sync contract for a future co-op mode.
 * Do not use localStorage as a multiplayer authority.
 */
export function createSyncClient(){return {connected:false,subscribe(){return ()=>{};},publish(){throw new Error("Realtime sync is not configured.");}};}
