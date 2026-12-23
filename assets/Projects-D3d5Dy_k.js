import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{i as t,n}from"./analytics-ytHH5ywA.js";import{c as r,f as i,l as a,n as o,o as s,s as c,t as l,u}from"./index-CHV0Mlsd.js";import{t as d}from"./mediaUtils-DHvxRvaD.js";import{r as f,t as p}from"./react-vendor-B9uCyMbz.js";var m=e(t()),h=p(),g=i(f)`
    text-decoration: none;
    color: inherit;
`,_=i.div`
    position: relative;
    width: 100%;
    max-width: 400px;
    background: ${r};
    border-radius: 4px;
    overflow: hidden;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    cursor: pointer;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px rgba(144, 205, 244, 0.2);
    }
`,v=i.div`
    position: relative;
    width: 100%;
    min-height: 180px;
    max-height: 240px;
    overflow: hidden;
    background: ${c};
    display: flex;
    align-items: center;
    justify-content: center;
`,y=i.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.2s ease;

    ${_}:hover & {
        transform: scale(1.05);
    }
`,b=i.div`
    padding: 1rem;
`,x=i.h3`
    margin: 0 0 0.5rem 0;
    font-size: 1.1rem;
    font-weight: 600;
    color: ${u};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`,S=i.p`
    margin: 0 0 0.75rem 0;
    font-size: 0.85rem;
    color: ${u};
    opacity: 0.8;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    line-height: 1.4;
`,C=i.div`
    position: absolute;
    bottom: calc(100% + 8px);
    left: 50%;
    transform: translateX(-50%);
    background: ${r};
    border: 1px solid rgba(144, 205, 244, 0.3);
    color: ${u};
    padding: 0.75rem 1rem;
    border-radius: 4px;
    font-size: 0.85rem;
    line-height: 1.5;
    max-width: 350px;
    width: max-content;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    pointer-events: none;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease, visibility 0.2s ease;
    z-index: 10;

    &::after {
        content: '';
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        border: 6px solid transparent;
        border-top-color: ${r};
    }
`,w=i.div`
    position: relative;
    width: 100%;

    &:hover ${C} {
        opacity: 1;
        visibility: visible;
    }
`,T=i.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
`,E=i.span`
    background: rgba(144, 205, 244, 0.1);
    color: ${a};
    padding: 2px 8px;
    border-radius: 2px;
    font-size: 0.75rem;
    font-weight: 500;
`,D=i.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 0.75rem;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
`,O=i.div`
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({$status:e})=>e===`Production`?`#4ade80`:e===`Beta`?`#fbbf24`:`#f87171`};
    margin-right: 6px;
`,k=i.span`
    font-size: 0.75rem;
    color: ${u};
    opacity: 0.6;
`,A=i.span`
    color: ${a};
    font-size: 0.85rem;
    font-weight: 500;
    transition: opacity 0.2s ease;

    &:hover {
        opacity: 0.8;
    }
`,j=({project:e,eager:t=!1})=>{let r=n();return h.jsx(g,{to:`/portfolio/project/${e.slug}`,onClick:()=>r?.capture(`project_card_clicked`,{project_id:e.id,project_title:e.title,category:e.category}),children:h.jsxs(_,{children:[h.jsx(v,{children:d(e.capsuleImage)?h.jsx(y,{as:`video`,src:e.capsuleImage,muted:!0,loop:!0,autoPlay:!0,playsInline:!0}):h.jsx(y,{loading:t?`eager`:`lazy`,decoding:`async`,src:e.capsuleImage,alt:e.title})}),h.jsxs(b,{children:[h.jsx(x,{children:e.title}),h.jsxs(w,{children:[h.jsx(S,{children:e.shortDescription}),h.jsx(C,{children:e.shortDescription})]}),h.jsx(T,{children:e.tags.slice(0,3).map(e=>h.jsx(E,{children:e},e))}),h.jsxs(D,{children:[h.jsxs(`div`,{children:[h.jsx(O,{$status:e.status}),h.jsx(k,{children:e.category})]}),h.jsx(A,{children:`View Details →`})]})]})]})})},M=i.div`
  padding: 2rem;
  color: ${u};
`,N=i.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(350px, 100%), 1fr));
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
`,P=i.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
`,F=i.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`,I=i.h1`
  font-size: 2rem;
  margin: 0;
  font-weight: 700;
`,L=i.p`
  margin: 0;
  opacity: 0.7;
  font-size: 0.9rem;
`,R=i.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`,z=i.button`
  background: ${({$active:e})=>e?`rgba(144, 205, 244, 0.15)`:`transparent`};
  color: ${({$active:e})=>e?a:u};
  border: 1px solid ${({$active:e})=>e?a:`rgba(255, 255, 255, 0.1)`};
  border-radius: 4px;
  padding: 0.4rem 0.85rem;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s ease;
  opacity: ${({$active:e})=>e?1:.7};

  &:hover {
    opacity: 1;
    background: ${({$active:e})=>e?`rgba(144, 205, 244, 0.2)`:`rgba(255, 255, 255, 0.05)`};
  }
`,B=()=>{let e=n();l(o.pages.projects.title);let[t,r]=m.useState([]),[i,a]=m.useState(`all`);m.useEffect(()=>{(async()=>{let e=await s();r(e)})()},[]);let c=t.filter(e=>{if(i===`all`)return!0;let t=e.experienceId!==-1;return i===`professional`?t:i!==`personal`||!t}).sort((e,t)=>e.order===t.order?e.id-t.id:e.order-t.order);return h.jsxs(M,{children:[h.jsxs(P,{children:[h.jsxs(F,{children:[h.jsx(I,{children:`Projects`}),h.jsx(L,{children:`Browse my portfolio projects`})]}),h.jsxs(R,{children:[h.jsx(z,{$active:i===`all`,"aria-pressed":i===`all`,onClick:()=>{a(`all`),e?.capture(`projects_filter_changed`,{filter:`all`})},children:`Tous`}),h.jsx(z,{$active:i===`professional`,"aria-pressed":i===`professional`,onClick:()=>{a(`professional`),e?.capture(`projects_filter_changed`,{filter:`professional`})},children:`Professionnels`}),h.jsx(z,{$active:i===`personal`,"aria-pressed":i===`personal`,onClick:()=>{a(`personal`),e?.capture(`projects_filter_changed`,{filter:`personal`})},children:`Personnels`})]})]}),h.jsx(N,{children:c.map((e,t)=>h.jsx(j,{project:e,eager:t<3},e.id))})]})};export{B as default};