// ================= đo lường ẩn danh bằng GA4: người chơi từ đâu tới, làm việc nào, bỏ ở đâu
// Không gửi tên nhà. Mất mạng, bị chặn hay chưa có mã thì game chạy như thường. Link và tên sự kiện: docs/do-luong.md
const DL=(()=>{
  const id=window.__GA||GA_ID,bat=/^G-[A-Z0-9]+$/.test(id)&&(!!window.__GA||!MAN&&GA_MIEN.includes(location.hostname));
  const im={gui(){},bd(){},xong(){}};if(!bat)return im;
  try{
    const q=new URLSearchParams(location.search),kho=(k,o)=>{try{if(o===undefined)return window[k].getItem('don-nha-do');window[k].setItem('don-nha-do',o)}catch{return null}};
    // máy của đội làm game: mở link có ?noibo=1 một lần là máy đó được đánh dấu, ?noibo=0 thì bỏ
    if(q.has('noibo'))kho('localStorage',q.get('noibo')==='0'?'':'noibo');const noibo=kho('localStorage')==='noibo';
    // mở ngay trong app nào
    const ua=navigator.userAgent,app=(/Zalo/i.test(ua)&&'zalo')||(/Messenger|FBAN\/Orca|MessengerLite/i.test(ua)&&'messenger')||(/FBAN|FBAV|FB_IAB/.test(ua)&&'facebook')||(/Instagram/.test(ua)&&'instagram')||(/TikTok|musical_ly|BytedanceWebview|trill/i.test(ua)&&'tiktok')||'';
    const mo=app||(matchMedia('(display-mode: standalone)').matches||navigator.standalone?'man-hinh-chinh':'trinh-duyet');
    // nguồn: utm_* đầy đủ, hoặc ?src=zalo viết gọn. Link không gắn gì mà mở trong app thì đoán theo app, ghi rõ là đoán
    const sach=s=>(s||'').toLowerCase().replace(/[^a-z0-9._-]+/g,'-').slice(0,60),u={};for(const k of['source','medium','campaign','content','term']){const v=sach(q.get('utm_'+k));if(v)u[k]=v}
    const src=sach(q.get('src'));if(!u.source&&src)u.source=src;if(u.source&&!u.medium)u.medium='social';
    const cu=kho('sessionStorage');if(!u.source&&!document.referrer&&app&&!cu){u.source=app;u.medium='social';u.content='doan-theo-app'}kho('sessionStorage','1');
    const P=new URLSearchParams();if(u.source)for(const k in u)P.set('utm_'+k,u[k]);
    // bỏ đuôi nguồn khỏi thanh địa chỉ, để ai chép link gửi tiếp không mang theo nguồn của người trước
    let don=false;for(const k of[...q.keys()])if(/^(utm_.*|src|noibo)$/.test(k)){q.delete(k);don=true}if(don)history.replaceState(history.state,'',location.pathname+(q.size?'?'+q:'')+location.hash);
    window.dataLayer=window.dataLayer||[];const g=function(){window.dataLayer.push(arguments)};
    g('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    g('js',new Date());
    g('config',id,{page_location:location.origin+location.pathname+(P.size?'?'+P:''),allow_google_signals:false,allow_ad_personalization_signals:false,ban:BAN_GAME,mo_trong:mo,...(noibo?{traffic_type:'internal',debug_mode:true}:{})});
    const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(s);
    const gui=(ten,o={})=>{try{g('event',ten,{...o,mien:sv.mien||'chua-chon'})}catch{}};
    let loi=0;const baoLoi=m=>{if(loi++<3)gui('loi_game',{loi:String(m||'').slice(0,90)})};addEventListener('error',e=>{if(e.message)baoLoi(e.message)});addEventListener('unhandledrejection',e=>baoLoi(e.reason?.message||e.reason));
    let v='',t=0;const so=()=>DAY.filter(d=>sv.done[d.id]).length;
    return{gui,
      bd(d){v=d.id;t=performance.now();gui('bat_dau_viec',{viec:d.id,lam_lai:sv.done[d.id]?'co':'khong'})},
      // gọi trước khi ghi sv.done, để biết đây là lần đầu hay làm lại. Mỗi lần bắt đầu chỉ tính xong một lần
      xong(d){if(v!==d.id)return;v='';const moi=!sv.done[d.id],n=so()+(moi?1:0);gui('xong_viec',{viec:d.id,lam_lai:moi?'khong':'co',giay:Math.round((performance.now()-t)/1000),so_viec:n});if(moi&&n===DAY.length)gui('xong_het')}};
  }catch{return im}
})();
