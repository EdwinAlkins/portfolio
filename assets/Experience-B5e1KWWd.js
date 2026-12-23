import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{i as t,n}from"./analytics-ytHH5ywA.js";import{a as r,f as i,l as a,n as o,t as s,u as c}from"./index-CHV0Mlsd.js";import{t as l}from"./react-vendor-B9uCyMbz.js";var u=e(t()),d=l(),f=i.div`
  padding: 2rem;
  color: ${c};

  @media (max-width: 768px) {
    padding: 1rem;
  }
`,p=i.h1`
  font-size: 3rem;
  color: ${a};
  margin-bottom: 2rem;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 1.5rem;
  }
`,m=i.div`
  max-width: 800px;
  margin: 0 auto;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    width: 2px;
    background-color: ${a};
    top: 0;
    bottom: 0;
    left: 50%;
    margin-left: -1px;
    z-index: 0;
  }

  @media (max-width: 768px) {
    &::after {
      left: 31px;
    }
  }
`,h=i.div`
  padding: 10px 40px;
  position: relative;
  width: 50%;
  box-sizing: border-box;

  &:nth-child(odd) {
    left: 0;
    text-align: right;
  }

  &:nth-child(even) {
    left: 50%;
    text-align: left;
  }

  &::after {
    content: '';
    position: absolute;
    width: 16px;
    height: 16px;
    background-color: ${a};
    border-radius: 50%;
    top: 15px;
    right: -8px;
    z-index: 1;
  }

  &:nth-child(even)::after {
    left: -8px;
    right: auto;
  }

  @media (max-width: 768px) {
    width: 100%;
    padding-left: 70px;
    padding-right: 25px;

    &:nth-child(odd), &:nth-child(even) {
      left: 0;
      text-align: left;
    }

    &::after {
      left: 23px !important;
      right: auto !important;
    }
  }
`,g=i.span`
  display: block;
  font-weight: bold;
  margin-bottom: 0.5rem;
  color: ${a};
`,_=i.h3`
  margin: 0 0 0.5rem 0;

  a {
    color: inherit;
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: ${a};
    }
  }
`,v=i.div`
  margin: 0;
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`,y=i.div`
  margin-top: 0.5rem;
  font-size: 0.9rem;
  opacity: 0.85;
`,b=i.a`
  color: ${a};
  text-decoration: none;
  font-weight: bold;
  margin-bottom: 0.5rem;
  display: block;

  &:hover {
    text-decoration: underline;
  }
`,x=i.p`
  margin: 0.5rem 0;
`,S=()=>{let e=n();s(o.pages.experience.title);let[t,i]=u.useState([]);return u.useEffect(()=>{(async()=>{let e=await r();i(e)})()},[]),d.jsxs(f,{children:[d.jsx(p,{children:`Experience`}),d.jsx(m,{children:t.map(t=>d.jsxs(h,{children:[d.jsxs(g,{children:[t.startDate,` - `,t.endDate]}),d.jsx(_,{children:t.title}),d.jsxs(v,{children:[d.jsx(b,{href:t.companyUrl,target:`_blank`,rel:`noopener noreferrer`,onClick:()=>e?.capture(`experience_company_link_clicked`,{company:t.company,url:t.companyUrl}),children:t.company}),d.jsx(x,{children:t.description}),d.jsx(y,{children:t.technologies})]})]},t.id))})]})};export{S as default};