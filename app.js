const {useState,useEffect,useRef,useCallback} = React;

/* ===== SMALL COMPONENTS ===== */
function StatCard({icon,value,label,trend,accent}){
  const [count,setCount]=useState(0);
  useEffect(()=>{
    let n=0;const target=typeof value==='number'?value:parseInt(value.replace(/[^0-9]/g,''));
    const step=Math.ceil(target/60);
    const id=setInterval(()=>{n+=step;if(n>=target){setCount(target);clearInterval(id)}else setCount(n)},20);
    return ()=>clearInterval(id);
  },[value]);
  const fmt=typeof value==='string'&&value.includes('₹')?'₹'+count.toLocaleString('en-IN'):count.toLocaleString('en-IN');
  return(
    <div className="stat-card" style={{'--accent':accent}}>
      <div className="stat-icon"><i className={`fas ${icon}`}/></div>
      <div className="stat-info"><span className="stat-value">{fmt}</span><span className="stat-label">{label}</span></div>
      <span className={`stat-trend ${trend>0?'up':'down'}`}><i className={`fas fa-arrow-${trend>0?'up':'down'}`}/> {Math.abs(trend)}%</span>
    </div>
  );
}

function AlumniCard({a}){
  return(
    <div className="alumni-card">
      <div className="avatar"><img src={a.avatar} alt={a.name}/></div>
      <div className="name">{a.name}</div>
      <div className="batch">Batch of {a.batch}</div>
      <div className="dept">{a.dept}</div>
      <div className="company"><i className="fas fa-building"/>{a.company} — {a.role}</div>
      <div className="tags">{a.skills.map(s=><span className="tag" key={s}>{s}</span>)}</div>
      <div className="social-links">
        <a href="#"><i className="fab fa-linkedin"/></a>
        <a href="#"><i className="fas fa-envelope"/></a>
        <a href="#"><i className="fab fa-github"/></a>
      </div>
    </div>
  );
}

function EventCard({e}){
  return(
    <div className="event-card">
      <div className="event-img-placeholder" style={{background:`linear-gradient(135deg,${e.color},${e.color}88)`}}><i className={`fas ${e.icon}`}/></div>
      <div className="event-body">
        <div className="event-category">{e.category}</div>
        <div className="event-title">{e.title}</div>
        <div className="event-meta">
          <span><i className="fas fa-calendar"/> {e.date}</span>
          <span><i className="fas fa-clock"/> {e.time}</span>
          <span><i className="fas fa-map-marker-alt"/> {e.location}</span>
        </div>
      </div>
      <div className="event-footer">
        <span className="attendees"><i className="fas fa-users"/> {e.attendees} attending</span>
        <button className="btn btn-sm btn-primary">Register</button>
      </div>
    </div>
  );
}

function MentorCard({m}){
  return(
    <div className="mentor-card">
      <div className="mentor-header">
        <div className="avatar"><img src={m.avatar} alt={m.name}/></div>
        <div><div className="name">{m.name}</div><div className="title">{m.title}</div></div>
      </div>
      <div className="expertise">{m.expertise.map(e=><span className="tag" key={e}>{e}</span>)}</div>
      <div className="rating"><span className="stars">{'★'.repeat(Math.floor(m.rating))}</span> {m.rating} · {m.sessions} sessions</div>
      <button className="btn btn-primary btn-sm connect-btn"><i className="fas fa-plug"/> Connect</button>
    </div>
  );
}

function JobCard({j}){
  return(
    <div className="job-card">
      <div className="job-logo"><i className={`fas ${j.icon}`}/></div>
      <div className="job-info">
        <div className="job-title">{j.title}</div>
        <div className="job-company">{j.company}</div>
        <div className="job-meta">
          <span><i className="fas fa-map-marker-alt"/> {j.location}</span>
          <span><i className="fas fa-rupee-sign"/> {j.salary}</span>
          <span><i className="fas fa-clock"/> {j.posted}</span>
        </div>
      </div>
      <span className={`job-type ${j.type==='Internship'?'intern':''}`}>{j.type}</span>
    </div>
  );
}

function CampaignCard({c}){
  const pct=Math.round((c.raised/c.goal)*100);
  return(
    <div className="campaign-card">
      <div className="campaign-title">{c.title}</div>
      <div className="campaign-desc">{c.desc}</div>
      <div className="progress-bar"><div className="progress-bar-fill" style={{width:pct+'%'}}/></div>
      <div className="campaign-meta"><span>₹{(c.raised/100000).toFixed(1)}L raised</span><span>{pct}% of ₹{(c.goal/100000).toFixed(0)}L</span></div>
    </div>
  );
}

/* ===== PAGE COMPONENTS ===== */
function Dashboard(){
  const chartRef=useRef(null);const deptRef=useRef(null);
  useEffect(()=>{
    const ctx=chartRef.current?.getContext('2d');
    if(ctx){new Chart(ctx,{type:'line',data:{labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],datasets:[{label:'Registrations',data:[120,190,150,220,280,310,250,290,340,380,420,460],borderColor:'#6c63ff',backgroundColor:'rgba(108,99,255,.1)',fill:true,tension:.4,pointRadius:4,pointBackgroundColor:'#6c63ff'}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{color:'#2a2a4520'},ticks:{color:'#8892b0'}},y:{grid:{color:'#2a2a4520'},ticks:{color:'#8892b0'}}}}});}
    const ctx2=deptRef.current?.getContext('2d');
    if(ctx2){new Chart(ctx2,{type:'doughnut',data:{labels:['CS','Electronics','Mechanical','Civil','MBA'],datasets:[{data:[4200,2800,2100,1800,1947],backgroundColor:['#6c63ff','#ff6584','#22c55e','#f59e0b','#38bdf8'],borderWidth:0}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{color:'#8892b0',padding:12}}}}});}
  },[]);
  return(
    <section className="page active" id="page-dashboard">
      <div className="page-header"><div><h1>Dashboard</h1><p className="page-subtitle">Welcome back! Here's your alumni network overview.</p></div>
        <button className="btn btn-primary"><i className="fas fa-download"/> Export Report</button></div>
      <div className="stats-grid">
        <StatCard icon="fa-user-graduate" value={12847} label="Total Alumni" trend={12} accent="var(--primary)"/>
        <StatCard icon="fa-calendar-check" value={156} label="Events This Year" trend={8} accent="var(--success)"/>
        <StatCard icon="fa-handshake" value={432} label="Active Mentorships" trend={24} accent="var(--warning)"/>
        <StatCard icon="fa-rupee-sign" value="₹2850000" label="Donations Raised" trend={32} accent="var(--info)"/>
      </div>
      <div className="dashboard-grid">
        <div className="card chart-card"><div className="card-header"><h3>Alumni Registration Trends</h3></div><div className="card-body"><canvas ref={chartRef} style={{height:240}}/></div></div>
        <div className="card chart-card"><div className="card-header"><h3>Alumni by Department</h3></div><div className="card-body"><canvas ref={deptRef} style={{height:240}}/></div></div>
      </div>
      <div className="dashboard-grid">
        <div className="card"><div className="card-header"><h3>Recent Activity</h3></div><div className="card-body">
          <div className="activity-list">{ACTIVITIES.map((a,i)=>(
            <div className="activity-item" key={i}><div className="activity-icon" style={{background:a.color+'22',color:a.color}}><i className={`fas ${a.icon}`}/></div>
              <div><div className="activity-text">{a.text}</div><div className="activity-time">{a.time}</div></div></div>
          ))}</div></div></div>
        <div className="card"><div className="card-header"><h3>Upcoming Events</h3></div><div className="card-body">
          <div className="event-list-mini">{EVENTS.slice(0,3).map(e=>(
            <div className="event-mini-item" key={e.id}><div className="event-date-badge"><span className="day">{e.date.split(' ')[1].replace(',','')}</span><span className="month">{e.date.split(' ')[0]}</span></div>
              <div className="event-mini-info"><div className="title">{e.title}</div><div className="meta"><i className="fas fa-map-marker-alt"/> {e.location}</div></div></div>
          ))}</div></div></div>
      </div>
    </section>
  );
}

function AlumniDirectory(){
  const [showFilters,setShowFilters]=useState(false);
  const [filters,setFilters]=useState({batch:'',dept:'',location:''});
  const filtered=ALUMNI.filter(a=>{
    if(filters.batch&&a.batch!==filters.batch)return false;
    if(filters.dept&&a.dept!==filters.dept)return false;
    if(filters.location&&a.location!==filters.location)return false;
    return true;
  });
  return(
    <section className="page active">
      <div className="page-header"><div><h1>Alumni Directory</h1><p className="page-subtitle">Browse and manage alumni records.</p></div>
        <div className="header-actions">
          <button className="btn btn-outline" onClick={()=>setShowFilters(!showFilters)}><i className="fas fa-filter"/> Filters</button>
          <button className="btn btn-primary"><i className="fas fa-plus"/> Add Alumni</button>
        </div></div>
      {showFilters&&<div className="filters-panel">
        <div className="filter-group"><label>Batch Year</label><select value={filters.batch} onChange={e=>setFilters({...filters,batch:e.target.value})}><option value="">All</option><option>2023</option><option>2022</option><option>2021</option><option>2020</option></select></div>
        <div className="filter-group"><label>Department</label><select value={filters.dept} onChange={e=>setFilters({...filters,dept:e.target.value})}><option value="">All</option><option>Computer Science</option><option>Electronics</option><option>Mechanical</option><option>Civil</option><option>MBA</option></select></div>
        <button className="btn btn-sm btn-ghost" onClick={()=>setFilters({batch:'',dept:'',location:''})}>Clear</button>
      </div>}
      <div className="alumni-grid">{filtered.map((a,i)=><AlumniCard a={a} key={i}/>)}</div>
    </section>
  );
}

function EventsPage(){
  const [tab,setTab]=useState('upcoming');
  return(
    <section className="page active">
      <div className="page-header"><div><h1>Events</h1><p className="page-subtitle">Discover and participate in alumni events.</p></div>
        <button className="btn btn-primary"><i className="fas fa-plus"/> Create Event</button></div>
      <div className="events-tabs">
        {['upcoming','past','my-events'].map(t=><button key={t} className={`tab-btn ${tab===t?'active':''}`} onClick={()=>setTab(t)}>{t.replace('-',' ').replace(/\b\w/g,c=>c.toUpperCase())}</button>)}
      </div>
      <div className="events-grid">{EVENTS.map(e=><EventCard e={e} key={e.id}/>)}</div>
    </section>
  );
}

function MentorshipPage(){
  return(
    <section className="page active">
      <div className="page-header"><div><h1>Mentorship Program</h1><p className="page-subtitle">Connect with mentors or become one yourself.</p></div>
        <button className="btn btn-primary"><i className="fas fa-hand-holding-heart"/> Become a Mentor</button></div>
      <div className="mentorship-stats">
        <div className="mini-stat"><span className="mini-stat-value">432</span><span className="mini-stat-label">Active Pairs</span></div>
        <div className="mini-stat"><span className="mini-stat-value">89</span><span className="mini-stat-label">Available Mentors</span></div>
        <div className="mini-stat"><span className="mini-stat-value">156</span><span className="mini-stat-label">Seeking Mentors</span></div>
        <div className="mini-stat"><span className="mini-stat-value">4.8</span><span className="mini-stat-label">Avg Rating</span></div>
      </div>
      <h2 className="section-title">Featured Mentors</h2>
      <div className="mentors-grid">{MENTORS.map((m,i)=><MentorCard m={m} key={i}/>)}</div>
    </section>
  );
}

function JobsPage(){
  return(
    <section className="page active">
      <div className="page-header"><div><h1>Jobs & Internships</h1><p className="page-subtitle">Opportunities shared by alumni and partner companies.</p></div>
        <button className="btn btn-primary"><i className="fas fa-plus"/> Post Opportunity</button></div>
      <div className="jobs-list">{JOBS.map((j,i)=><JobCard j={j} key={i}/>)}</div>
    </section>
  );
}

function DonationsPage(){
  return(
    <section className="page active">
      <div className="page-header"><div><h1>Donations & Fundraising</h1><p className="page-subtitle">Support your alma mater and make a difference.</p></div>
        <button className="btn btn-primary"><i className="fas fa-heart"/> Donate Now</button></div>
      <div className="donation-hero">
        <div className="donation-progress-ring">
          <svg viewBox="0 0 200 200">
            <defs><linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#6c63ff"/><stop offset="100%" stopColor="#ff6584"/></linearGradient></defs>
            <circle cx="100" cy="100" r="90" className="progress-bg"/><circle cx="100" cy="100" r="90" className="progress-fill" style={{stroke:'url(#progressGrad)'}}/>
          </svg>
          <div className="progress-center"><span className="progress-value">₹28.5L</span><span className="progress-label">of ₹50L Goal</span></div>
        </div>
        <div className="donation-info"><h2>Annual Fund 2026</h2><p>Help us build a new innovation lab, upgrade campus infrastructure, and fund scholarships for deserving students.</p>
          <div className="donation-meta"><span><i className="fas fa-users"/> 1,247 Donors</span><span><i className="fas fa-clock"/> 45 Days Left</span></div></div>
      </div>
      <h2 className="section-title">Active Campaigns</h2>
      <div className="campaigns-grid">{CAMPAIGNS.map((c,i)=><CampaignCard c={c} key={i}/>)}</div>
    </section>
  );
}

function GalleryPage(){
  const imgs=[
    {h:220,color:'#6c63ff',icon:'fa-camera'},
    {h:280,color:'#ff6584',icon:'fa-image'},
    {h:200,color:'#22c55e',icon:'fa-photo-video'},
    {h:260,color:'#f59e0b',icon:'fa-images'},
    {h:240,color:'#38bdf8',icon:'fa-film'},
    {h:300,color:'#ec4899',icon:'fa-camera-retro'},
    {h:180,color:'#8b5cf6',icon:'fa-image'},
    {h:250,color:'#14b8a6',icon:'fa-photo-video'},
    {h:210,color:'#f97316',icon:'fa-camera'},
  ];
  return(
    <section className="page active">
      <div className="page-header"><div><h1>Gallery</h1><p className="page-subtitle">Memories and moments from alumni events.</p></div></div>
      <div className="gallery-grid">{imgs.map((img,i)=>(
        <div className="gallery-item" key={i}>
          <div className="gallery-placeholder" style={{height:img.h,background:`linear-gradient(135deg,${img.color}44,${img.color}22)`}}><i className={`fas ${img.icon}`} style={{color:img.color}}/></div>
          <div className="gallery-overlay"><i className="fas fa-search-plus"/></div>
        </div>
      ))}</div>
    </section>
  );
}

function SuccessStoriesPage(){
  return(
    <section className="page active">
      <div className="page-header"><div><h1>Success Stories</h1><p className="page-subtitle">Celebrating the achievements of our alumni.</p></div></div>
      <div className="stories-grid">{STORIES.map((s,i)=>(
        <div className="story-card" key={i}>
          <div className="quote"><i className="fas fa-quote-left"/></div>
          <div className="story-text">{s.text}</div>
          <div className="story-author"><div className="avatar"><img src={s.avatar} alt={s.name}/></div><div><div className="author-name">{s.name}</div><div className="author-role">{s.role}</div></div></div>
        </div>
      ))}</div>
    </section>
  );
}

/* ===== TOAST ===== */
function Toast({msg,type,onClose}){
  useEffect(()=>{const t=setTimeout(onClose,3000);return()=>clearTimeout(t)},[]);
  const icons={success:'fa-check-circle',error:'fa-exclamation-circle',info:'fa-info-circle'};
  return(<div className={`toast show ${type}`}><i className={`toast-icon fas ${icons[type]}`}/><span>{msg}</span></div>);
}

/* ===== MODAL ===== */
function Modal({open,onClose,children}){
  if(!open)return null;
  return(
    <div className={`modal-overlay ${open?'open':''}`} onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><i className="fas fa-times"/></button>
        <div className="modal-content">{children}</div>
      </div>
    </div>
  );
}

/* ===== MAIN APP ===== */
function App(){
  const [page,setPage]=useState('dashboard');
  const [sidebarCollapsed,setSidebarCollapsed]=useState(false);
  const [mobileOpen,setMobileOpen]=useState(false);
  const [dark,setDark]=useState(true);
  const [toasts,setToasts]=useState([]);
  const [modalOpen,setModalOpen]=useState(false);
  const [searchQuery,setSearchQuery]=useState('');

  const addToast=useCallback((msg,type='success')=>{
    const id=Date.now();
    setToasts(t=>[...t,{id,msg,type}]);
  },[]);
  const removeToast=useCallback(id=>{setToasts(t=>t.filter(x=>x.id!==id))},[]);

  const toggleTheme=()=>{setDark(!dark);document.body.classList.toggle('light');};

  const pages=['dashboard','alumni-directory','events','mentorship','jobs','donations','gallery','success-stories'];
  const pageLabels={dashboard:'Dashboard','alumni-directory':'Alumni Directory',events:'Events',mentorship:'Mentorship',jobs:'Jobs & Internships',donations:'Donations',gallery:'Gallery','success-stories':'Success Stories'};
  const pageIcons={dashboard:'fa-th-large','alumni-directory':'fa-users',events:'fa-calendar-alt',mentorship:'fa-handshake',jobs:'fa-briefcase',donations:'fa-hand-holding-heart',gallery:'fa-images','success-stories':'fa-trophy'};

  const renderPage=()=>{
    switch(page){
      case 'dashboard':return <Dashboard/>;
      case 'alumni-directory':return <AlumniDirectory/>;
      case 'events':return <EventsPage/>;
      case 'mentorship':return <MentorshipPage/>;
      case 'jobs':return <JobsPage/>;
      case 'donations':return <DonationsPage/>;
      case 'gallery':return <GalleryPage/>;
      case 'success-stories':return <SuccessStoriesPage/>;
      default:return <Dashboard/>;
    }
  };

  return(
    <>
      <aside className={`sidebar ${sidebarCollapsed?'collapsed':''} ${mobileOpen?'mobile-open':''}`}>
        <div className="sidebar-header">
          <div className="logo"><div className="logo-icon"><i className="fas fa-graduation-cap"/></div><span className="logo-text">AlumniConnect</span></div>
          <button className="sidebar-toggle" onClick={()=>{setSidebarCollapsed(!sidebarCollapsed);setMobileOpen(false)}}><i className="fas fa-bars"/></button>
        </div>
        <nav className="sidebar-nav"><ul>
          {pages.map(p=>(
            <li key={p}><a href="#" className={`nav-link ${page===p?'active':''}`} onClick={e=>{e.preventDefault();setPage(p);setMobileOpen(false)}}>
              <i className={`fas ${pageIcons[p]}`}/><span>{pageLabels[p]}</span></a></li>
          ))}
        </ul></nav>
        <div className="sidebar-footer"><div className="user-card">
          <div className="user-avatar"><img src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" alt="Admin"/></div>
          <div className="user-info"><span className="user-name">Dr. Priya Sharma</span><span className="user-role">Administrator</span></div>
        </div></div>
      </aside>

      <main className="main-content" style={{marginLeft:sidebarCollapsed?70:undefined}}>
        <header className="topbar">
          <button className="mobile-menu-btn" onClick={()=>setMobileOpen(!mobileOpen)}><i className="fas fa-bars"/></button>
          <div className="search-bar"><i className="fas fa-search"/><input placeholder="Search alumni, events, jobs..." value={searchQuery} onChange={e=>setSearchQuery(e.target.value)}/></div>
          <div className="topbar-actions">
            <button className="btn-icon notification-btn" onClick={()=>addToast('You have 5 new notifications','info')}><i className="fas fa-bell"/><span className="badge">5</span></button>
            <button className="btn-icon"><i className="fas fa-envelope"/><span className="badge">3</span></button>
            <div className="theme-toggle" onClick={toggleTheme}><i className={`fas ${dark?'fa-sun':'fa-moon'}`}/></div>
          </div>
        </header>
        <div className="page-container">{renderPage()}</div>
      </main>

      <div className="toast-container">{toasts.map(t=><Toast key={t.id} msg={t.msg} type={t.type} onClose={()=>removeToast(t.id)}/>)}</div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
