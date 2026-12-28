(()=>{
const titles=['Design research','Personas','Prototype testing','Design iteration','Accessibility review','Navigation','Usability study','Handoff'];
const objectives=[{objectiveId:'o1',text:'Document user feedback and identify common problems.',isComplete:true,evidence:'Five interviews summarized in the research log.'},{objectiveId:'o2',text:'Present the revised flow to the product team.',isComplete:false}];
const placement={placementId:'p1',studentId:'s1',studentName:'Maya Hassan',studentNumber:'S101',roleTitle:'Product Design Intern',companyName:'North Studio',collegeName:'Test College',supervisorName:'Test Supervisor',status:'Active',startDate:'2026-12-01',totalWeeks:8,requiredHours:120,agreedHours:120,verifiedWeeks:2,verifiedHours:30,endRequests:[],weeks:titles.map((workTitle,i)=>{
const status=i<2?'Verified':i===2?'Submitted':'Draft';
const done=i<3;
return {weekId:'w'+i,weekNumber:i+1,status,workTitle,planRevision:1,unlocked:i<=3,planEditable:i>=3,allocatedHours:15,verifiedHours:i<2?15:0,objectives,tasks:[{taskId:'design',title:'Design the onboarding flow',instructions:'Prepare three screens and explain the changes made after testing.',dueDate:'2026-12-28',files:[],latestOutcome:done?'Completed':null,submissions:i>3?[]:[{submissionId:'sub1',versionNumber:1,taskRevision:1,submittedAt:'2026-12-20',description:'Updated navigation and clarified the next step on each screen.',files:[],outcome:done?'Completed':null,feedback:done?'Clear visual hierarchy.':null}]}],reports:done?[{reportId:'r'+i,submissionNumber:1,submittedAt:'2026-12-21',reportedHours:15,companyFeedback:'Maya documented the usability sessions thoroughly. Next week, focus on keyboard navigation and simplify the first screen.',objectives,decision:i<2?'Verified':null,notes:i<2?'Reviewed the submitted work.':null}]:[]}
})};
const listing={listingId:'l1',title:'Product Design Intern',companyName:'North Studio',category:'Design',city:'Amman',workplaceMode:'Hybrid',capacity:3,status:'Pending review',contentRevision:2,rowVersion:'local',applicationDeadline:'2027-02-15',totalHours:120,description:'Join our product team to improve the onboarding experience. Work with a mentor to plan interviews, build prototypes and test accessible interfaces.',skills:['Figma','Prototyping','User research'],prerequisites:['Basic interface design experience','A portfolio with one case study'],questions:['Which project taught you the most?','How would you test a new design?'],colleges:[{name:'Test College',partnershipActive:true},{name:'City College',partnershipActive:false}],schedule:titles.map((title,i)=>({title,weekNumber:i+1,allocatedHours:15}))};
let tickets=[],visibility={restricted:false};
const original=window.fetch.bind(window),json=(v,status=200)=>new Response(JSON.stringify(v),{status,headers:{'Content-Type':'application/json'}});
window.fetch=async(input,opts={})=>{
 const u=new URL(input.url||input,location.href),p=u.pathname;
 if(u.origin!==location.origin)throw Error('Offline preview');
 if(!p.startsWith('/api/'))return original(input,opts);
 const method=opts.method||'GET',data=typeof opts.body==='string'?JSON.parse(opts.body):{};
 if(p==='/api/tickets'&&method==='POST'){
 const now=new Date().toISOString(),ticket={ticketId:crypto.randomUUID(),...data,requesterName:'Maya Hassan',requesterRole:'Student',isMine:true,status:'In progress',createdAt:now,updatedAt:now};
 const detail={ticket,entries:[{actorRole:'Student',actorName:'Maya Hassan',body:data.body,createdAt:now}]};tickets.unshift(detail);return json(detail)}
 if(p==='/api/tickets')return json(tickets.map(t=>t.ticket));
 if(p.startsWith('/api/tickets/')&&method==='GET')return json(tickets.find(t=>p.endsWith(t.ticket.ticketId)));
 if(p==='/api/placements')return json([placement]);
 if(p==='/api/placements/p1')return json(placement);
 if(p==='/api/supervisor/report-visibility'){if(method==='PUT')visibility=data;return json(visibility)}
 if(p==='/api/moderation/listings')return json(!u.searchParams.get('status')||u.searchParams.get('status')===listing.status?[listing]:[]);
 if(p==='/api/moderation/listings/l1'){listing.status=data.decision;listing.decisionReason=data.reason;return json({message:'Preview updated.'})}
 if(p==='/api/reports/r2/review'){let w=placement.weeks[2];Object.assign(w.reports[0],data);w.status=data.decision==='Verified'?'Verified':'Revision';w.planEditable=w.status==='Revision';if(!w.planEditable){w.verifiedHours=15;placement.verifiedHours=45;placement.verifiedWeeks=3}return json(placement)}
 if(p==='/api/submissions/sub1/review'){const t=placement.weeks[3].tasks[0];Object.assign(t.submissions[0],data);t.latestOutcome=data.outcome;return json(placement)}
 if(p==='/api/weeks/w3/report'){let w=placement.weeks[3];w.reports=[{...placement.weeks[2].reports[0],reportId:'r3',companyFeedback:data.feedback}];w.status='Submitted';w.planEditable=false;placement.weeks[4].unlocked=true;return json(placement)}
 if(p==='/api/weeks/w3/tasks/design'){let w=placement.weeks[3];if(method==='DELETE')w.tasks=[];else Object.assign(w.tasks[0],data);return json(placement)}
 return json({message:'Unavailable in this local preview.'},503);
};
})();
document.addEventListener('DOMContentLoaded',()=>{
const style=document.createElement('style');
style.textContent='.bi-three-dots::before{content:"⋯";font:700 20px system-ui}.bi-list::before{content:"☰"}.bi-chevron-down::before{content:"⌄"}.bi-chevron-right::before{content:"›"}.bi-chevron-left::before{content:"‹"}';
document.head.append(style);
});

document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const u=new URL(a.href,location.href);if(u.origin!==location.origin||u.pathname.startsWith('/bridgeway-ui-preview/'))return;e.preventDefault();location.href='/bridgeway-ui-preview'+(["/Supervisor/EarlyWarning","/Supervisor/Dashboard","/Student/Dashboard","/Company/Dashboard","/Platform/Dashboard"].includes(u.pathname)?u.pathname+'.html'+u.hash:'/')},true);
