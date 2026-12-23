import"./rolldown-runtime-Dl_DZoUm.js";import{i as e,n as t}from"./analytics-ytHH5ywA.js";import{d as n,f as r,l as i,n as a,t as o,u as s}from"./index-CHV0Mlsd.js";import{r as c,t as l}from"./react-vendor-B9uCyMbz.js";e();var u=l(),d=r.div`
  max-width: 720px;
  margin: 0 auto;
  padding: 3rem 1.5rem 5rem;
  color: ${s};
  line-height: 1.6;
`,f=r.h1`
  font-size: 2rem;
  margin-bottom: 0.25rem;
`,p=r.p`
  color: ${n};
  font-size: 0.85rem;
  margin: 0 0 2.5rem;
`,m=r.section`
  margin-bottom: 2rem;
`,h=r.h2`
  font-size: 1.15rem;
  color: ${i};
  margin-bottom: 0.6rem;
`,g=r.p`
  color: ${n};
  margin: 0 0 0.75rem;

  a {
    color: ${i};
    text-decoration: underline;
  }
`,_=r.ul`
  color: ${n};
  margin: 0 0 0.75rem;
  padding-left: 1.25rem;

  li {
    margin-bottom: 0.35rem;
  }
`,v=r.button`
  cursor: pointer;
  margin-top: 0.5rem;
  padding: 0.55rem 1.1rem;
  border-radius: 8px;
  border: 1px solid ${i};
  background-color: transparent;
  color: ${i};
  font-size: 0.9rem;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.8;
  }
`,y=r(c)`
  display: inline-block;
  margin-top: 2rem;
  color: ${i};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`,b=()=>{let e=t();o(a.pages.privacy.title);let n=()=>{e?.clear_opt_in_out_capturing(),window.location.reload()};return u.jsxs(d,{children:[u.jsx(f,{children:`Privacy Policy`}),u.jsx(p,{children:`Last updated: July 2026`}),u.jsxs(m,{children:[u.jsx(h,{children:`Who is responsible`}),u.jsxs(g,{children:[`This site is a personal portfolio operated by William Nauroy. For any question about your data, you can reach me at`,` `,u.jsx(`a`,{href:`mailto:william.nauroy+privacy@gmail.com`,onClick:()=>e?.capture(`privacy_contact_clicked`,{source:`who_is_responsible`}),children:`william.nauroy+privacy@gmail.com`}),`.`]})]}),u.jsxs(m,{children:[u.jsx(h,{children:`What data is collected, and why`}),u.jsxs(g,{children:[`The only purpose is `,u.jsx(`strong`,{children:`audience measurement`}),` — understanding how the site is used so I can improve it. No account, no advertising, no selling of data, and no cross-site tracking.`]}),u.jsxs(_,{children:[u.jsx(`li`,{children:`Pages visited and general navigation`}),u.jsx(`li`,{children:`Approximate location`}),u.jsx(`li`,{children:`Device and browser type`})]})]}),u.jsxs(m,{children:[u.jsx(h,{children:`Cookies and your choice`}),u.jsx(g,{children:`When you first visit, a banner lets you accept or decline analytics cookies:`}),u.jsxs(_,{children:[u.jsxs(`li`,{children:[u.jsx(`strong`,{children:`If you accept`}),`, a cookie is stored so your visits can be recognised over time.`]}),u.jsxs(`li`,{children:[u.jsx(`strong`,{children:`If you decline`}),`, the measurement continues in a fully anonymous, cookieless mode, and you cannot be individually identified.`]})]}),u.jsx(g,{children:`You can change your choice at any time:`}),u.jsx(v,{onClick:()=>{e?.capture(`privacy_manage_consent_clicked`),n()},children:`Manage my consent`})]}),u.jsxs(m,{children:[u.jsx(h,{children:`Processor and hosting`}),u.jsxs(g,{children:[`Analytics are handled by `,u.jsx(`strong`,{children:`PostHog`}),`, acting as a data processor on my behalf. Data is stored on`,` `,u.jsx(`strong`,{children:`PostHog Cloud EU`}),` (servers located in Frankfurt, Germany), so it never leaves the European Union. See the`,` `,u.jsx(`a`,{href:`https://posthog.com/privacy`,target:`_blank`,rel:`noopener noreferrer`,onClick:()=>e?.capture(`privacy_external_link_clicked`,{target:`posthog_policy`}),children:`PostHog privacy policy`}),`. The site itself is hosted on GitHub Pages.`]})]}),u.jsxs(m,{children:[u.jsx(h,{children:`Data retention`}),u.jsx(g,{children:`Analytics data is kept only as long as necessary for audience measurement, and is not used for any other purpose.`})]}),u.jsxs(m,{children:[u.jsx(h,{children:`Your rights`}),u.jsxs(g,{children:[`Under the GDPR you have the right to access, rectify, erase and object to the processing of your data, as well as to withdraw consent at any time. To exercise these rights, contact`,` `,u.jsx(`a`,{href:`mailto:william.nauroy+privacy@gmail.com`,onClick:()=>e?.capture(`privacy_contact_clicked`,{source:`your_rights`}),children:`william.nauroy+privacy@gmail.com`}),`. You may also lodge a complaint with the CNIL (`,u.jsx(`a`,{href:`https://www.cnil.fr`,target:`_blank`,rel:`noopener noreferrer`,onClick:()=>e?.capture(`privacy_external_link_clicked`,{target:`cnil`}),children:`cnil.fr`}),`).`]})]}),u.jsx(y,{to:`/portfolio`,onClick:()=>e?.capture(`privacy_back_to_home_clicked`),children:`← Back to home`})]})};export{b as default};