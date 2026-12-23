import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{i as t,n}from"./analytics-ytHH5ywA.js";import{d as r,f as i,l as a,t as o,u as s}from"./index-CHV0Mlsd.js";import{r as c,t as l}from"./react-vendor-B9uCyMbz.js";var u=e(t()),d=l(),f=i.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 70vh;
  padding: 2rem;
  text-align: center;
  color: ${s};
`,p=i.h1`
  font-size: 6rem;
  margin: 0;
  color: ${a};
  line-height: 1;
`,m=i.p`
  font-size: 1.25rem;
  margin: 1rem 0 0.5rem;
`,h=i.p`
  color: ${r};
  margin: 0 0 2rem;
`,g=i(c)`
  color: ${a};
  text-decoration: none;
  border: 1px solid ${a};
  padding: 0.6rem 1.2rem;
  border-radius: 6px;
  transition: background-color 0.2s, color 0.2s;

  &:hover {
    background-color: ${a};
    color: #030711;
  }
`,_=()=>{let e=n();return o(`Page not found`),u.useEffect(()=>{e?.capture(`page_not_found`,{attempted_path:window.location.pathname,referrer:document.referrer})},[e]),d.jsxs(f,{children:[d.jsx(p,{children:`404`}),d.jsx(m,{children:`Page introuvable`}),d.jsx(h,{children:`La page que vous cherchez n'existe pas ou a été déplacée.`}),d.jsx(g,{to:`/portfolio`,children:`Retour à l'accueil`})]})};export{_ as default};