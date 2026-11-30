import React from 'react';

export const workflowChapter={
 id:'workflows',title:'三条工作流：从需求到验收',en:'Three workflows for building UI',
 part:'让体验连成整体',minutes:25,level:'综合实践',
 terms:['工作流','Build Something New','Fix an Existing App','Build for Mobile'],
 lead:'同样是一个抽屉，第一次决定它该长什么样、修好它每天重复播放的动画、让它在手机上跟手，是三个不同的任务。',
 goal:'根据手头的问题选一条路线，为下一步准备输入，并说清楚怎样才算做完。',
 sourceUrl:'https://aiforui.dev/skills',
 quiz:{q:'排单台每次刷新都会闪动，调度员还经常找不到刚改期的订单。第一步该做什么？',options:['给改期的订单增加高亮入场','观察刷新路径，先去掉反复打断阅读的运动','先把所有动画时长缩短一半'],answer:1,why:'先让未变化的订单保持稳定，再观察改期后的定位问题。这样才能判断哪条反馈值得加回来。'},
 task:'选一个正在开发的界面，记下用户正在完成的任务、适用的路线，以及第一步要交给下一步的东西。写一个同事能照着重复的验收动作。'
};

const routes=[
 {
  name:'Build Something New',title:'新增报价版本比较',url:'https://aiforui.dev/build-something-new',
  context:'客户要决定是否接受新版报价。两版总价只差 300 元，但材料涨了 800 元，运费少了 500 元。设计师还没决定用弹窗还是行内展开。官网用分享菜单说明这条路线；如果交互形式已经确定，可以直接从 animate 开始。',
  steps:[
   ['prototype','把同一份报价做成弹窗和行内展开两版。请同事找出涨价最多的一项，再回到刚才看的行。记录哪版需要来回翻找，并留下选中的原型。'],
   ['animate','假设选中行内展开。让差额明细从对应材料行展开，金额立即可读。展开到一半再收起，检查明细能否从当前位置返回。'],
   ['break-ui','换入超长材料名、零差额、负差额和已删除的项目。在窄窗口逐行核对正负号与单位，修复金额折行造成的误读。'],
   ['review-animations','在修复后的分支审查展开、收起和连续切换。若收起时焦点仍留在隐藏明细，记录复现步骤，修好后再审。'],
   ['learn-taste','回看本轮纠正。如果报价员确实要求“金额立即出现，别让我等数字滚完”，请他确认适用范围与理由，再写入项目设计约定。']
  ],
  check:'交给另一位报价员一份未见过的报价，请他指出哪两项抵消成了 300 元差额。随后仅用键盘关闭明细，检查能否继续核对下一行。'
 },
 {
  name:'Fix an Existing App',title:'修整反复刷新的生产排单台',url:'https://aiforui.dev/existing-app',
  context:'排单台每 30 秒更新一次。调度员在读交期时，整张表会重新淡入；真正需要关注的改期订单却容易漏看。先录下从选中订单、等待刷新到确认新交期的完整操作，后面每次都用它作比较。',
  steps:[
   ['remove-animations','先取消未变化行在轮询时的入场，保留正在提交改期的状态反馈。再等一次刷新，检查视线与选中行能否停在原处。'],
   ['improve-animations','审查保留下来的动效。若改期面板在快速重开时跳回起点，把操作、期望行为和涉及组件写成修复计划；选定并执行后，用同一操作复查。'],
   ['find-animation-opportunities','请调度员改一张单。若提交后订单因排序移动、他找不到新位置，提出只提示这张单的方案，同时注明触发时机和关闭动态时的文本反馈。'],
   ['animate','只实现已选方案：订单出现在新位置时给交期单元格一次短暂提示，文字保留新交期。普通轮询不重复触发。'],
   ['animation-performance','在同一设备用同一组订单重复改期并录制性能轨迹。若排序时出现长帧，对照录制区分数据处理与动画开销，再用相同步骤复测。']
  ],
  check:'先让数据原样刷新，再改一张单。第一次应能继续读原行，第二次应能找到新交期。报告分别附上这两次操作的观察，以及录制设备和数据量。'
 },
 {
  name:'Build for Mobile',title:'在现场用手机更换收货地址',url:'https://aiforui.dev/build-for-mobile',
  context:'现场人员从订单底部打开地址抽屉，搜索门店并确认。通讯录有 200 条记录；用拇指滚列表、拖抽屉、点选门店时，三种动作容易互相干扰。',
  steps:[
   ['pick-ui-library','先查项目现有抽屉能否处理焦点返回、背景滚动锁定和半屏停靠。用同一张订单试开关；记录要复用的组件及仍需配置的行为。'],
   ['gestures','让把手拖动抽屉，列表负责滚动，点地址只选中。分别试慢拖后松手、快甩、滚到列表中段再点选，记下每次由哪个控件响应。'],
   ['mobile-native','在手机上输入门店名，检查键盘弹出后确认按钮是否可达。收起键盘再旋转屏幕，核对地址选择是否保留、底部操作是否避开系统手势区。'],
   ['animation-performance','用 10 条和 200 条地址分别录制拖动。若只有长列表卡顿，先看是否在每次位移时重绘全部行，再根据记录决定要减少重复渲染还是虚拟化列表。']
  ],
  check:'请现场同事单手搜索并选中最后一家门店。点确认前订单保留原地址，确认后显示新地址；另走一次取消路径。记录机型、浏览器、键盘状态和未通过的操作。'
 }
];

export default function WorkflowStudy(){
 return <>
  <p className="prose-section">步骤名称与顺序取自 AI for UI 的三篇公开指南。下面的报价、排单与收货地址均为本书编写的练习情境，文中的数据供复现案例使用。</p>
  {routes.map(route=><section className="prose-section workflow-case" key={route.name}>
   <h2>{route.title}</h2><p><a href={route.url} target="_blank" rel="noreferrer">{route.name} · 官网指南 ↗</a></p>
   <p>{route.context}</p>
   <ol>{route.steps.map(([skill,action])=><li key={skill}><a href={'#'+skill}>/{skill}</a><p>{action}</p></li>)}</ol>
   <h3>怎样验收</h3><p>{route.check}</p>
  </section>)}
 </>
}
