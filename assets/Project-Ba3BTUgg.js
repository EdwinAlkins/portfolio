import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{i as t,n}from"./analytics-ytHH5ywA.js";import{c as r,f as i,i as a,l as o,o as s,t as c,u as l}from"./index-CHV0Mlsd.js";import{t as u}from"./mediaUtils-DHvxRvaD.js";import{r as d,s as f,t as p}from"./react-vendor-B9uCyMbz.js";import m from"./NotFound-COX6reCw.js";var h=e(t()),g=p(),_={github:{icon:`fab fa-github`,label:`GitHub`},demo:{icon:`fas fa-external-link-alt`,label:`Live Demo`},documentation:{icon:`fas fa-book`,label:`Documentation`},dockerhub:{icon:`fab fa-docker`,label:`Docker Hub`},pypi:{label:`PyPI`},article:{label:`Article`}},v=e=>e.charAt(0).toUpperCase()+e.slice(1),y=i.div`
  color: ${l};
`,b=i.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
`,x=i(d)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: ${l};
  opacity: 0.7;
  text-decoration: none;
  margin-bottom: 1.5rem;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 1;
  }
`,ee=i.div`
  margin-bottom: 2rem;
`,te=i.h1`
  font-size: 2rem;
  margin: 0 0 0.5rem 0;
  font-weight: 700;
`,ne=i.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
`,S=i.span`
  background: rgba(144, 205, 244, 0.15);
  color: ${o};
  padding: 4px 12px;
  border-radius: 2px;
  font-size: 0.85rem;
  font-weight: 500;
`,C=i.a`
  background: rgba(144, 205, 244, 0.15);
  color: ${o};
  padding: 4px 12px;
  border-radius: 2px;
  font-size: 0.85rem;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(144, 205, 244, 0.25);
  }
`,w=i.span`
  background: rgba(255, 255, 255, 0.1);
  color: ${l};
  padding: 4px 12px;
  border-radius: 2px;
  font-size: 0.85rem;
  font-weight: 500;
`,T=i.span`
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({$status:e})=>e===`Production`?`#4ade80`:e===`Beta`?`#fbbf24`:`#f87171`};
  margin-right: 6px;
`,E=i.section`
  margin-bottom: 2rem;
`,D=i.h2`
  font-size: 1.25rem;
  margin: 0 0 1rem 0;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid rgba(144, 205, 244, 0.3);
`,O=i.div`
  font-size: 1rem;
  line-height: 1.7;
  opacity: 0.9;

  p {
    margin: 0.5rem 0;
  }

  ul {
    margin: 0.5rem 0;
    padding-left: 1.5rem;
  }

  li {
    margin: 0.25rem 0;
  }

  strong {
    color: ${o};
    font-weight: 600;
  }
`,re=e=>{if(!e)return null;let t=e.split(`
`),n=[],r=[],i=[],a=()=>{if(i.length>0){let e=i.join(` `);n.push(g.jsx(`p`,{children:s(e)},`p-${n.length}`)),i=[]}},o=()=>{r.length>0&&(n.push(g.jsx(`ul`,{children:r.map((e,t)=>g.jsx(`li`,{children:e},`li-${t}`))},`ul-${n.length}`)),r=[])},s=e=>{let t=[],n=/\*\*(.+?)\*\*/g,r=0,i;for(;(i=n.exec(e))!==null;)i.index>r&&t.push(e.substring(r,i.index)),t.push(g.jsx(`strong`,{children:i[1]},`b-${i.index}`)),r=i.index+i[0].length;return r<e.length&&t.push(e.substring(r)),t.length>0?t:e};for(let e=0;e<t.length;e++){let n=t[e].trim();if(n.startsWith(`- `)||n.startsWith(`* `)){a();let e=n.substring(2);r.push(s(e))}else n===``?(a(),o()):(o(),i.push(n))}return a(),o(),n},ie=i.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`,k=i.span`
  background: rgba(255, 255, 255, 0.05);
  padding: 6px 12px;
  border-radius: 2px;
  font-size: 0.85rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
`,A=i.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
`,j=i.img`
  width: 100%;
  border-radius: 4px;
  background: ${r};
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: scale(1.02);
    box-shadow: 0 4px 16px rgba(144, 205, 244, 0.2);
  }
`,M=i.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`,N=i.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(144, 205, 244, 0.15);
  color: ${o};
  padding: 0.75rem 1.25rem;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 500;
  border: 1px solid rgba(144, 205, 244, 0.3);
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: rgba(144, 205, 244, 0.25);
    transform: translateY(-2px);
  }
`,P=i.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`,F=i.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(144, 205, 244, 0.1);
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-size: 0.9rem;
`,I=i.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 2rem;
`,L=i.div`
  position: relative;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  align-items: center;
`,R=i.img`
  max-width: 100%;
  max-height: 85vh;
  object-fit: contain;
  border-radius: 4px;
`,z=i.button`
  position: absolute;
  top: -40px;
  right: 0;
  background: none;
  border: none;
  color: ${l};
  font-size: 2rem;
  cursor: pointer;
  padding: 0.5rem;
  transition: color 0.2s ease;

  &:hover {
    color: ${o};
  }
`,B=i.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(144, 205, 244, 0.2);
  border: none;
  color: ${o};
  font-size: 2rem;
  cursor: pointer;
  padding: 1rem 1.5rem;
  border-radius: 4px;
  transition: background 0.2s ease;

  @media (max-width: 768px) {
    z-index: 1;
    padding: 0.5rem 0.9rem;
    background: rgba(3, 7, 17, 0.7);
  }

  &:hover {
    background: rgba(144, 205, 244, 0.4);
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
`,V=i(B)`
  left: -80px;

  @media (max-width: 768px) {
    left: 0;
  }
`,H=i(B)`
  right: -80px;

  @media (max-width: 768px) {
    right: 0;
  }
`,U=i.div`
  color: ${l};
  margin-top: 1rem;
  font-size: 0.9rem;
  opacity: 0.7;
`,W=()=>{let{slug:e}=f(),t=n(),[r,i]=h.useState(null),[l,d]=h.useState(!0),[p,B]=h.useState(null),[W,G]=h.useState(!1),[K,q]=h.useState(0);c(r?.title);let J=h.useRef(null),Y=r?String(r.id):void 0;h.useEffect(()=>{J.current=r},[r]),h.useEffect(()=>{if(!e)return;let n=Date.now();return()=>{let r=Math.round((Date.now()-n)/1e3);r<1||(t?.capture(`project_view_time`,{project_id:J.current?String(J.current.id):e,project_title:J.current?.title,time_spent_seconds:r}),r>20&&t?.setPersonProperties({is_engaged_reader:!0}))}},[e,t]),h.useEffect(()=>{(async()=>{d(!0);try{let t=(await s()).find(t=>t.slug===e||String(t.id)===e)||null;if(i(t),t?.experienceId&&t.experienceId>0){let e=await a(t.experienceId);B(e||null)}else B(null)}finally{d(!1)}})()},[e]);let X=h.useCallback(e=>{q(e),G(!0),t?.capture(`project_image_modal_opened`,{project_id:Y,image_index:e})},[Y,t]),Z=h.useCallback(()=>{G(!1)},[]),Q=h.useCallback(()=>{r&&K>0&&q(K-1)},[r,K]),$=h.useCallback(()=>{r&&K<r.images.length-1&&q(K+1)},[r,K]);return h.useEffect(()=>{let e=e=>{W&&(e.key===`Escape`&&Z(),e.key===`ArrowLeft`&&Q(),e.key===`ArrowRight`&&$())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[W,Z,Q,$]),l?g.jsx(y,{children:g.jsx(b,{children:`Loading...`})}):r?g.jsxs(y,{children:[g.jsxs(b,{children:[g.jsx(x,{to:`/portfolio/projects`,children:`← Back to Projects`}),g.jsxs(ee,{children:[g.jsx(te,{children:r.title}),g.jsxs(ne,{children:[g.jsxs(S,{children:[g.jsx(T,{$status:r.status}),r.status]}),g.jsx(S,{children:r.category}),p?g.jsxs(C,{href:p.companyUrl,target:`_blank`,rel:`noopener noreferrer`,children:[p.company,` (`,p.startDate,` - `,p.endDate,`)`]}):g.jsx(w,{children:`Personal Project`})]})]}),g.jsxs(E,{children:[g.jsx(D,{children:`About`}),g.jsx(O,{children:re(r.longDescription)})]}),g.jsxs(E,{children:[g.jsx(D,{children:`Tags`}),g.jsx(ie,{children:r.tags.map(e=>g.jsx(k,{children:e},e))})]}),g.jsxs(E,{children:[g.jsx(D,{children:`Technologies`}),g.jsx(P,{children:r.technologies.map(e=>g.jsxs(F,{children:[g.jsx(`i`,{className:`fab fa-${e}`,style:{color:o,fontSize:`1.1rem`}}),g.jsx(`span`,{children:e})]},e))})]}),r.images&&r.images.length>0&&g.jsxs(E,{children:[g.jsx(D,{children:`Project Images`}),g.jsx(A,{children:r.images.map((e,t)=>u(e)?g.jsx(j,{as:`video`,src:e,muted:!0,loop:!0,autoPlay:!0,playsInline:!0,onClick:()=>X(t)},t):g.jsx(j,{loading:`lazy`,decoding:`async`,src:e,alt:`${r.title} - Image ${t+1}`,onClick:()=>X(t)},t))})]}),r.links&&Object.keys(r.links).length>0&&g.jsxs(E,{children:[g.jsx(D,{children:`Links`}),g.jsx(M,{children:Object.entries(r.links).map(([e,n])=>{if(!n)return null;let r=_[e],i=r?.icon,a=r?.label??v(e),o=Array.isArray(n)?n:[n];return o.map((n,r)=>g.jsxs(N,{href:n,target:`_blank`,rel:`noopener noreferrer`,onClick:()=>t?.capture(`project_link_clicked`,{project_id:Y,link_type:e,url:n}),children:[i&&g.jsx(`i`,{className:i}),` `,a,o.length>1?` #${r+1}`:``]},`${e}-${r}`))})})]})]}),W&&r&&g.jsx(I,{onClick:Z,children:g.jsxs(L,{onClick:e=>e.stopPropagation(),children:[g.jsx(z,{onClick:Z,children:`×`}),g.jsx(V,{onClick:Q,disabled:K===0,children:`‹`}),u(r.images[K])?g.jsx(R,{as:`video`,src:r.images[K],controls:!0,autoPlay:!0,playsInline:!0},K):g.jsx(R,{src:r.images[K],alt:`${r.title} - Image ${K+1}`}),g.jsx(H,{onClick:$,disabled:K===r.images.length-1,children:`›`}),g.jsxs(U,{children:[K+1,` / `,r.images.length]})]})})]}):g.jsx(m,{})};export{W as default};