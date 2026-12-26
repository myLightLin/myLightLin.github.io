/* empty css                 */import{c}from"./createLucideIcon-Cp8i1tmc.js";import{S as M}from"./shopping-bag-CSZpWaPX.js";import{d as b,a as n,b as r,e,F as u,g as h,c as y,r as k,h as v,t as o,n as C,j as f,f as x,A as z,m as S,s as w,_ as I}from"./_plugin-vue_export-helper-Bm-Ytpgm.js";/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=c("ClipboardCheckIcon",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=c("MessagesSquareIcon",[["path",{d:"M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z",key:"p1xzt8"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1",key:"1cx29u"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V=c("WifiOffIcon",[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69",key:"1dl1wf"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523",key:"4k23kn"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643",key:"1grhjp"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764",key:"z3jwby"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=c("WifiIcon",[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]]),q={class:"play-study"},N={class:"modules",role:"group","aria-label":"选择业务模块"},D=["aria-pressed","onClick"],F={class:"row"},H={class:"sync","aria-live":"polite"},L={key:0,class:"hint"},O={class:"hint"},$=b({__name:"WatchSdk",setup(A){const p=[{name:"聊天",icon:B,initial:"收到 2 条消息",restored:"补齐 3 条新消息，共 5 条"},{name:"商品",icon:M,initial:"正在讲解手账本",restored:"同步当前商品，换成了钢笔"},{name:"签到",icon:W,initial:"签到进行中",restored:"签到已结束，关闭入口"}],l=z(["聊天","商品"]),d=S(()=>p.filter(i=>l.value.includes(i.name))),s=w(0),m=["已连接","连接中断","已恢复"],_=["模拟断线","重新连接","再试一次"];function g(i){s.value=0,l.value=l.value.includes(i)?l.value.filter(t=>t!==i):[...l.value,i]}return(i,t)=>(n(),r("div",q,[t[1]||(t[1]=e("div",{class:"layer"},[e("strong",null,"uni-app 观看页"),e("span",{class:"hint"},"界面 · 导航 · 设备权限")],-1)),e("div",N,[(n(),r(u,null,h(p,a=>e("button",{key:a.name,type:"button","aria-pressed":l.value.includes(a.name),onClick:E=>g(a.name)},[(n(),y(k(a.icon),{size:19,"aria-hidden":"true"})),v(o(a.name),1)],8,D)),64))]),t[2]||(t[2]=e("div",{class:"layer core"},[e("strong",null,"共享核心"),e("span",null,"观看授权 · 消息连接 · 会话恢复")],-1)),e("div",F,[e("span",{class:C(["status",{offline:s.value===1}]),role:"status"},[(n(),y(k(s.value===1?f(V):f(j)),{size:17,"aria-hidden":"true"})),v(" "+o(m[s.value])+" · "+o(d.value.length)+" 个模块 ",1)],2),e("button",{type:"button",class:"primary",onClick:t[0]||(t[0]=a=>s.value=(s.value+1)%3)},o(_[s.value]),1)]),e("div",H,[d.value.length?x("",!0):(n(),r("p",L,"只保留观看会话。点选上方模块，接入互动功能。")),(n(!0),r(u,null,h(d.value,a=>(n(),r("p",{key:a.name},[e("span",null,o(a.name),1),e("span",O,o(s.value===2?a.restored:a.initial)+o(s.value===1?"（待同步）":""),1)]))),128))])]))}}),K=I($,[["__scopeId","data-v-2ce3bf8b"]]);export{K as default};
