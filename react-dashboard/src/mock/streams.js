

const base = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
// We append fake query params to simulate distinct URLs from same source
const streams = Array.from({length:6}).map((_,i)=> base + `?v=${i+1}`);
export default streams;
