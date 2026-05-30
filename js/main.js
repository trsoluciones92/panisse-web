(function(){
  'use strict';

  /* ========== NAV TOGGLE ========== */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('[data-menu]');
  const closeMenu = () => {
    if(!menu||!toggle)return;
    menu.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded','false');
  };
  if(toggle&&menu){
    toggle.addEventListener('click',()=>{
      const open=menu.classList.toggle('is-open');
      toggle.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded',String(open));
    });
    menu.addEventListener('click',e=>{if(e.target.matches('.nav-link,.nav-link *'))closeMenu()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
    document.addEventListener('click',e=>{
      if(!menu.classList.contains('is-open'))return;
      if(!e.target.closest('.nav'))closeMenu();
    });
  }

  /* ========== MOBILE MEGA-MENU ========== */
  document.querySelectorAll('.nav-link.has-sub').forEach(link=>{
    link.addEventListener('click',function(e){
      if(window.innerWidth>1024)return;
      e.preventDefault();
      this.classList.toggle('active');
      const dd=this.querySelector('.mega-dropdown');
      if(dd)dd.classList.toggle('active');
    });
  });

  /* ========== STICKY HEADER ========== */
  const header=document.querySelector('[data-header]');
  const setScrolled=()=>{header?.classList.toggle('is-scrolled',window.scrollY>8)};
  setScrolled();
  window.addEventListener('scroll',setScrolled,{passive:true});

  /* ========== HEADER THEME (dark sections) ========== */
  const themedSections=document.querySelectorAll('[data-header-theme]');
  if(header&&themedSections.length&&'IntersectionObserver'in window){
    const observer=new IntersectionObserver(entries=>{
      const visible=entries.filter(e=>e.isIntersecting)
        .sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
      if(!visible)return;
      header.classList.toggle('is-over-dark',visible.target.dataset.headerTheme==='dark');
    },{rootMargin:'-18% 0px -64% 0px',threshold:[0,.25,.5,.75,1]});
    themedSections.forEach(s=>observer.observe(s));
  }

  /* ========== REVEAL ON SCROLL ========== */
  const revealZones=document.querySelectorAll('.reveal-zone');
  if(revealZones.length&&'IntersectionObserver'in window){
    const ro=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          ro.unobserve(entry.target);
        }
      });
    },{threshold:.1});
    revealZones.forEach(s=>ro.observe(s));
  }else{
    revealZones.forEach(s=>s.classList.add('is-visible'));
  }

  /* ========== HERO SLIDER ========== */
  const slider=document.querySelector('.hero-slider');
  if(slider){
    const track=slider.querySelector('.slider-track');
    const slides=slider.querySelectorAll('.slide');
    const dots=slider.querySelectorAll('.slider-dot');
    const prev=slider.querySelector('.slider-arrow.prev');
    const next=slider.querySelector('.slider-arrow.next');
    let current=0;
    const total=slides.length;
    let autoplay;
    let autoplayPaused=false;

    const startAutoplay=()=>{
      if(autoplay)clearInterval(autoplay);
      if(!autoplayPaused)autoplay=setInterval(()=>goTo(current+1),5000);
    };
    const stopAutoplay=()=>{
      if(autoplay){clearInterval(autoplay);autoplay=null}
    };
    const resumeAutoplay=()=>{
      autoplayPaused=false;
      startAutoplay();
    };

    const goTo=idx=>{
      if(idx<0)idx=total-1;
      if(idx>=total)idx=0;
      current=idx;
      track.style.transform=`translateX(-${current*100}%)`;
      dots.forEach((d,i)=>d.classList.toggle('active',i===current));
    };

    if(prev)prev.addEventListener('click',()=>goTo(current-1));
    if(next)next.addEventListener('click',()=>goTo(current+1));
    dots.forEach((d,i)=>d.addEventListener('click',()=>goTo(i)));

    // Autoplay with pause-on-hover and keyboard support
    startAutoplay();
    slider.addEventListener('mouseenter',stopAutoplay);
    slider.addEventListener('mouseleave',resumeAutoplay);
    slider.addEventListener('touchstart',stopAutoplay);
    slider.addEventListener('touchend',resumeAutoplay);
    slider.addEventListener('focusin',stopAutoplay);
    slider.addEventListener('focusout',resumeAutoplay);

    // Keyboard navigation (left/right arrows) when slider or its children are focused
    slider.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'){e.preventDefault();goTo(current-1)}
      if(e.key==='ArrowRight'){e.preventDefault();goTo(current+1)}
    });
    // Make slider focusable for keyboard nav
    if(!slider.getAttribute('tabindex'))slider.setAttribute('tabindex','0');
  }

  /* ========== WHATSAPP FORM ========== */
  const whatsappForm=document.querySelector('[data-whatsapp-form]');
  if(whatsappForm){
    whatsappForm.addEventListener('submit',event=>{
      event.preventDefault();
      const data=new FormData(whatsappForm);
      const name=String(data.get('name')||'').trim();
      const phone=String(data.get('phone')||'').trim();
      const message=String(data.get('message')||'').trim();
      const text=[
        'Hola Panisse, quiero reservar una cita.',
        name?'Nombre: '+name:'',
        phone?'Teléfono: '+phone:'',
        message?'Necesito: '+message:''
      ].filter(Boolean).join('\n');
      window.location.href='https://wa.me/34982301193?text='+encodeURIComponent(text);
    });
  }

  /* ========== SEARCH OVERLAY ========== */
  const searchBtn=document.querySelector('[data-search-btn]');
  const searchOverlay=document.querySelector('[data-search-overlay]');
  const searchInput=searchOverlay?.querySelector('input');
  const searchResults=searchOverlay?.querySelector('.search-results');
  const searchClose=searchOverlay?.querySelector('[data-search-close]');

  // Product catalog data for search
  const searchProducts = [
    {id:1,name:'Mó Amaretto Sun',brand:'La Cocktelera',price:'49 €',cat:'Sol',img:'product-01.webp'},
    {id:2,name:'Mó French',brand:'La Cocktelera',price:'89 €',cat:'Graduada',img:'product-02.webp'},
    {id:3,name:'Mó Tonic Sun',brand:'La Cocktelera',price:'49 €',cat:'Sol',img:'product-03.webp'},
    {id:4,name:'Mó Cocktelera Ghini',brand:'La Cocktelera',price:'89 €',cat:'Graduada',img:'product-04.webp'},
    {id:5,name:'Mó Dark Sun',brand:'La Cocktelera',price:'49 €',cat:'Sol',img:'product-05.webp'},
    {id:6,name:'Mó Michelada',brand:'La Cocktelera',price:'89 €',cat:'Graduada',img:'product-06.webp'},
    {id:7,name:'Mó Lemonade Sun',brand:'La Cocktelera',price:'49 €',cat:'Sol',img:'product-07.webp'},
    {id:8,name:'Mó Painkiller',brand:'La Cocktelera',price:'89 €',cat:'Graduada',img:'product-08.webp'},
    {id:9,name:'Victoria',brand:'Antica Occhialeria',price:'Desde 320 €',cat:'Graduada',img:'product-09.webp'},
    {id:10,name:'SK6036U',brand:'Swarovski',price:'Desde 280 €',cat:'Graduada',img:'product-10.webp'},
    {id:11,name:'EA4258',brand:'Emporio Armani',price:'Desde 210 €',cat:'Graduada',img:'product-11.webp'},
    {id:12,name:'EA4270',brand:'Emporio Armani',price:'Desde 220 €',cat:'Graduada',img:'product-12.webp'},
    {id:13,name:'Baron',brand:'Panisse Boutique',price:'Desde 180 €',cat:'Graduada',img:'product-13.webp'},
    {id:14,name:'RB3025 Aviator Chromance',brand:'Ray-Ban',price:'Desde 195 €',cat:'Sol',img:'product-14.webp'},
  ];

  if(searchBtn&&searchOverlay){
    const openSearch=()=>{
      searchOverlay.classList.add('is-open');
      searchOverlay.setAttribute('aria-hidden','false');
      setTimeout(()=>searchInput?.focus(),100);
      document.body.style.overflow='hidden';
    };
    const closeSearch=()=>{
      searchOverlay.classList.remove('is-open');
      searchOverlay.setAttribute('aria-hidden','true');
      document.body.style.overflow='';
      if(searchInput)searchInput.value='';
      if(searchResults)searchResults.innerHTML='';
      searchBtn?.focus();
    };
    searchBtn.addEventListener('click',openSearch);
    if(searchClose)searchClose.addEventListener('click',closeSearch);
    searchOverlay.addEventListener('click',e=>{if(e.target===searchOverlay)closeSearch()});
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&searchOverlay.classList.contains('is-open')){
        e.preventDefault();
        closeSearch();
      }
    });

    if(searchInput&&searchResults){
      // Normalize string: lowercase + remove accents/diacritics
      const normalizeStr=str=>str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
      searchInput.addEventListener('input',function(){
        const raw=this.value;
        const q=normalizeStr(raw);
        if(!q){searchResults.innerHTML='';return;}
        const matches=searchProducts.filter(p=>
          normalizeStr(p.name).includes(q)||
          normalizeStr(p.brand).includes(q)||
          normalizeStr(p.cat).includes(q)
        );
        if(!matches.length){
          searchResults.innerHTML='<div class="search-empty">No encontramos resultados para "'+raw+'"</div>';
          return;
        }
        searchResults.innerHTML=matches.slice(0,8).map(p=>
          '<a class="search-result-item" href="pages/seleccion-gafas.html">'+
            '<img src="assets/products-webp/'+p.img+'" alt="'+p.name+'" loading="lazy">'+
            '<div class="sr-info"><strong>'+p.name+'</strong><span>'+p.brand+' · '+p.cat+'</span></div>'+
            '<span class="sr-price">'+p.price+'</span>'+
          '</a>'
        ).join('');
      });
    }
  }

  /* ========== COOKIE CONSENT ========== */
  const cookieBanner=document.querySelector('[data-cookie-banner]');
  if(cookieBanner&&!localStorage.getItem('panisse_cookies')){
    setTimeout(()=>cookieBanner.classList.add('is-visible'),500);
    const accept=cookieBanner.querySelector('[data-cookie-accept]');
    const reject=cookieBanner.querySelector('[data-cookie-reject]');
    if(accept)accept.addEventListener('click',()=>{
      localStorage.setItem('panisse_cookies','accepted');
      cookieBanner.classList.remove('is-visible');
      // Here we would load GA/Analytics
    });
    if(reject)reject.addEventListener('click',()=>{
      localStorage.setItem('panisse_cookies','rejected');
      cookieBanner.classList.remove('is-visible');
    });
  }

  /* ========== CATALOG FILTERS ========== */
  const filterSelects=document.querySelectorAll('[data-filter]');
  if(filterSelects.length){
    filterSelects.forEach(sel=>{
      sel.addEventListener('change',function(){
        const filter=this.dataset.filter;
        const value=this.value;
        // Simple filter: store in URL params
        const url=new URL(window.location);
        if(value&&value!=='all')url.searchParams.set(filter,value);
        else url.searchParams.delete(filter);
        window.location.href=url.toString();
      });
    });
  }

  /* ========== NEWSLETTER FORM ========== */
  document.querySelectorAll('.newsletter-form').forEach(form=>{
    form.addEventListener('submit',function(e){
      e.preventDefault();
      const input=this.querySelector('input[type="email"]');
      if(!input||!input.value.trim())return;
      const email=input.value.trim();
      // Store in localStorage for now, in production send to Mailchimp/API
      let subs=JSON.parse(localStorage.getItem('panisse_newsletter')||'[]');
      if(!subs.includes(email)){
        subs.push(email);
        localStorage.setItem('panisse_newsletter',JSON.stringify(subs));
      }
      input.value='';
      const btn=this.querySelector('button');
      const orig=btn.textContent;
      btn.textContent='✓ Suscrito';
      setTimeout(()=>btn.textContent=orig,2000);
    });
  });

  /* ========== WISHLIST TOGGLE ========== */
  document.querySelectorAll('.pc-wishlist').forEach(btn=>{
    btn.addEventListener('click',function(e){
      e.preventDefault();
      this.classList.toggle('is-active');
      // Visual feedback
      if(this.classList.contains('is-active')){
        this.querySelector('svg')?.setAttribute('fill','currentColor');
      }else{
        this.querySelector('svg')?.setAttribute('fill','none');
      }
    });
  });

  /* ========== PERFORMANCE: defer non-critical ========== */
  if('loading' in HTMLImageElement.prototype){
    document.querySelectorAll('img[loading="lazy"]').forEach(img=>{
      img.src=img.src; // trigger native lazy
    });
  }

  /* ========== LAZY IMAGE LOAD DETECTION ========== */
  document.querySelectorAll('img[loading="lazy"]').forEach(img=>{
    if(img.complete){img.classList.add('loaded')}
    else{img.addEventListener('load',()=>img.classList.add('loaded'));img.addEventListener('error',()=>img.classList.add('loaded'))}
  });

  /* ========== SMOOTH SCROLL FOR ANCHOR LINKS ========== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click',function(e){
      const href=this.getAttribute('href');
      if(href==='#'||href==='#!')return;
      const target=document.querySelector(href);
      if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}
    });
  });

  /* ========== ANALYTICS EVENT TRACKING ========== */
  document.querySelectorAll('[data-analytics]').forEach(el=>{
    el.addEventListener('click',function(){
      const event=this.dataset.analytics;
      if(window.gtag)gtag('event','click',{event_category:'interaction',event_label:event});
    });
  });

  /* ========== CATALOG PAGINATION ========== */
  const productWall = document.getElementById('product-wall');
  const tiles = productWall ? Array.from(productWall.querySelectorAll('.product-tile')) : [];
  const paginationLinks = document.querySelectorAll('.pagination-page');
  const paginationPrev = document.querySelector('.pagination-prev');
  const paginationNext = document.querySelector('.pagination-next');
  const perPage = 10;
  const totalPages = 12;
  let currentPage = 1;

  function showPage(page) {
    if (page < 1 || page > totalPages) return;
    currentPage = page;
    const start = (page - 1) * perPage;
    const end = Math.min(start + perPage, tiles.length);

    tiles.forEach((tile, i) => {
      tile.style.display = (i >= start && i < end) ? '' : 'none';
    });

    // Update pagination active state
    paginationLinks.forEach(link => {
      const p = parseInt(link.dataset.page, 10);
      link.classList.toggle('is-active', p === page);
      if (p === page) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    // Update prev/next disabled state
    if (paginationPrev) {
      paginationPrev.style.opacity = page === 1 ? '0.3' : '1';
      paginationPrev.style.pointerEvents = page === 1 ? 'none' : 'auto';
    }
    if (paginationNext) {
      paginationNext.style.opacity = page === totalPages ? '0.3' : '1';
      paginationNext.style.pointerEvents = page === totalPages ? 'none' : 'auto';
    }

    // Update filter count
    const filterCount = document.querySelector('.filter-count');
    if (filterCount) {
      const showing = Math.min(end, tiles.length);
      filterCount.textContent = 'Mostrando ' + showing + ' de 112 productos';
    }

    // Scroll to top of product wall
    if (productWall) productWall.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (paginationLinks.length) {
    paginationLinks.forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const page = parseInt(this.dataset.page, 10);
        if (page && page !== currentPage) showPage(page);
      });
    });
  }

  if (paginationPrev) {
    paginationPrev.addEventListener('click', function (e) {
      e.preventDefault();
      showPage(currentPage - 1);
    });
  }

  if (paginationNext) {
    paginationNext.addEventListener('click', function (e) {
      e.preventDefault();
      showPage(currentPage + 1);
    });
  }

  // Initialize: show page 1
  if (tiles.length) showPage(1);

  /* ========== VIEW TOGGLE (Grid / List) ========== */
  const viewBtns = document.querySelectorAll('.view-btn');
  if (viewBtns.length && productWall) {
    viewBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        viewBtns.forEach(b => b.classList.remove('is-active'));
        this.classList.add('is-active');
        const view = this.dataset.view;
        productWall.classList.toggle('is-list', view === 'list');
      });
    });
  }

  /* ========== FILTER CLEAR ========== */
  const filterClearBtn = document.querySelector('[data-filter-clear]');
  if (filterClearBtn) {
    filterClearBtn.addEventListener('click', function () {
      document.querySelectorAll('[data-filter]').forEach(sel => {
        sel.value = sel.options[0].value;
      });
      // Reset to page 1
      showPage(1);
    });
  }

  /* ========== UPDATE FILTER COUNT ON FILTER CHANGE ========== */
  document.querySelectorAll('[data-filter]').forEach(sel => {
    sel.addEventListener('change', function () {
      const filterCount = document.querySelector('.filter-count');
      if (filterCount) {
        filterCount.textContent = 'Mostrando 112 de 112 productos';
      }
      showPage(1);
    });
  });

})();
