import { useEffect, useRef, useState } from 'react';

// useSync accepts an array of video element refs 
export default function useSync(videos, enabled=true){
  const leaderRef = useRef(null);
  const syncIntervalRef = useRef(null);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(()=>{
    if(!enabled) return;
    const vids = videos.filter(Boolean);
    if(vids.length===0) return;

    // choose leader as first video
    leaderRef.current = vids[0];

    const startSync = ()=>{
      setIsSyncing(true);
      // start all playing together
      try{
        const master = leaderRef.current;
        const masterTime = master.currentTime;
        vids.forEach(v=>{
         
          try{ v.currentTime = masterTime; }catch(e){}
          v.play().catch(()=>{});
        });
      }catch(e){}

 
      syncIntervalRef.current = setInterval(()=>{
        const master = leaderRef.current;
        if(!master) return;
        const masterTime = master.currentTime;
        vids.forEach(v=>{
          if(v===master) return;
          const drift = v.currentTime - masterTime;
          const abs = Math.abs(drift);
          if(abs > 0.6){
            
            try{ v.currentTime = masterTime; }catch(e){}
          } else if (abs > 0.1){
           
            const adjust = drift > 0 ? 0.98 : 1.02; 
            const prev = v.playbackRate;
            v.playbackRate = adjust;
            setTimeout(()=>{ v.playbackRate = prev; }, 700);
          }
        });
      }, 500);
    };

  
    let readyCount = 0;
    const handlers = vids.map(v=>{
      const onCanPlay = ()=>{
        readyCount += 1;
        if(readyCount === vids.length){ startSync(); }
      };
      v.addEventListener('canplay', onCanPlay, {once:true});
      return {v, onCanPlay};
    });

    return ()=>{
      setIsSyncing(false);
      if(syncIntervalRef.current) clearInterval(syncIntervalRef.current);
      handlers.forEach(h=>h.v.removeEventListener('canplay', h.onCanPlay));
    };
  }, [videos.join ? videos.join(',') : videos.length, enabled]);

  return { isSyncing };
}
