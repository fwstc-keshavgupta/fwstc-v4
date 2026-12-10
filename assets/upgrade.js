document.addEventListener('DOMContentLoaded',()=>{
  for(const [id,to,event] of [['lead-form','info@fwstc.in','lead_email_intent'],['career-form','hr@fwstc.in','career_email_intent']]){
    const f=document.getElementById(id);
    if(!f)continue;
    f.addEventListener('submit',e=>{
      e.preventDefault();
      e.stopImmediatePropagation();
      const d=new FormData(f);
      const body=[...d.entries()].map(([k,v])=>k+': '+v).join('\n');
      window.dataLayer=window.dataLayer||[];
      window.dataLayer.push({event});
      location.href='mailto:'+to+'?subject='+encodeURIComponent(id==='lead-form'?'FWSTC course enquiry':'Fly Wings career interest')+'&body='+encodeURIComponent(body);
    },true);
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(!a)return;
    let h=a.getAttribute('href')||'';
    let event=h.startsWith('tel:')?'phone_click':h.includes('wa.link')?'whatsapp_click':null;
    if(event){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event});}
  });

  /* Responsive mobile/tablet drawer: allow scrolling & dynamic <details> expansion */
  const menuBtn=document.getElementById('menuBtn');
  const mobileMenu=document.getElementById('mobileMenu');
  if(menuBtn&&mobileMenu){
    const syncMenuState=()=>{
      const open=mobileMenu.style.maxHeight&&mobileMenu.style.maxHeight!=='0px';
      mobileMenu.classList.toggle('fw-menu-open',open);
      menuBtn.setAttribute('aria-expanded',String(open));
    };
    menuBtn.addEventListener('click',()=>requestAnimationFrame(syncMenuState));
    mobileMenu.querySelectorAll('.m-link').forEach(l=>l.addEventListener('click',()=>requestAnimationFrame(syncMenuState)));
    mobileMenu.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{
      if(mobileMenu.classList.contains('fw-menu-open')){
        mobileMenu.style.maxHeight='calc(100dvh - 76px)';
      }
    }));
    const closeMenu=()=>{
      mobileMenu.style.maxHeight='0px';
      mobileMenu.classList.remove('fw-menu-open');
      menuBtn.setAttribute('aria-expanded','false');
      const icon=document.getElementById('menuIcon');
      if(icon)icon.innerHTML='<path d="M4 7h16M4 12h16M4 17h10"/>';
    };
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobileMenu.classList.contains('fw-menu-open'))closeMenu();});
    window.addEventListener('resize',()=>{if(window.innerWidth>=1280&&mobileMenu.classList.contains('fw-menu-open'))closeMenu();});
  }
});
