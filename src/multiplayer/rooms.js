/**
 * Multiplayer room interface placeholder.
 * GitHub Pages is static hosting, so rooms cannot be authoritative here.
 * Connect a real backend (e.g. Supabase/Firebase) before enabling co-op.
 */
export function createRoomClient(){return {available:false,reason:"Co-op requires an authenticated realtime backend.",create:async()=>{throw new Error("Multiplayer backend is not configured.");},join:async()=>{throw new Error("Multiplayer backend is not configured.");}};}
