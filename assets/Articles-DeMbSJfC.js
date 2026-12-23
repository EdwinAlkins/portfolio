import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{i as t,n}from"./analytics-ytHH5ywA.js";import{d as r,f as i,l as a,n as o,r as s,t as c,u as l}from"./index-CHV0Mlsd.js";import{t as u}from"./react-vendor-B9uCyMbz.js";var d=e(t()),f=u(),p=i.div`
  padding: 2rem;
  color: ${l};
`,m=i.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.5rem;
`,h=i.a`
  display: block;
  padding: 1.25rem 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  text-decoration: none;
  color: ${l};
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${a};
    transform: translateY(-2px);
  }
`,g=i.h2`
  font-size: 1.15rem;
  margin: 0 0 0.4rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`,_=i.i`
  color: ${a};
  font-size: 0.85rem;
`,v=i.p`
  margin: 0;
  color: ${r};
  font-size: 0.95rem;
  line-height: 1.5;
`,y=()=>{let[e,t]=d.useState([]),r=n();return c(o.pages.articles.title),d.useEffect(()=>{(async()=>{let e=await s();t(e.sort((e,t)=>e.order===t.order?e.id-t.id:e.order-t.order))})()},[]),f.jsxs(p,{children:[f.jsx(`h1`,{children:`Articles`}),f.jsx(m,{children:e.map(e=>f.jsxs(h,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,onClick:()=>r?.capture(`article_clicked`,{article_id:e.id,title:e.title,url:e.url}),children:[f.jsxs(g,{children:[e.title,f.jsx(_,{className:`fas fa-external-link-alt`})]}),e.description&&f.jsx(v,{children:e.description})]},e.id))})]})};export{y as default};