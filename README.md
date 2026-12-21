# openretail

**[open.umetea.ai](https://open.umetea.ai)** · [English](#english) · [中文](#中文)

![openretail](assets/home-zh.png)

---

<a id="中文"></a>

## 中文

我们在做门店运营系统的过程中，会把沉淀下来的流程、方法和数据做脱敏处理，去掉公司、门店、员工和顾客等可识别信息，按**人、货、场、运营、经营**五大业务领域整理，在这里公开分享，供同行参考和复用。

### 五大业务领域

整个项目按门店经营的五大业务领域分类，逐个补齐：

| 领域 | 范围 | 已发布 |
|---|---|---|
| **人** People | 员工、加盟商 / 合作伙伴、培训师、顾客、供应商人员 | [员工全周期](https://open.umetea.ai/employee-lifecycle/) |
| **货** Product | 产品 / 菜单、配方 / 原料、物料 / 包材、设备 / 耗材、库存 / 采购 | 筹备中 |
| **场** Place | 门店 / 站点、区域 / 商圈、物业 / 房东、空间 / 布局、设备 / 设施 | [门店全周期](https://open.umetea.ai/store-lifecycle/) |
| **运营** Operations | 任务 / 工单、检查 / 巡检、维修 / 保养、事件 / 异常、排班 / 出勤 | 筹备中 |
| **经营** Business | 销售 / 收入、成本 / 费用、利润 / 预算、营销 / 增长、数据分析 | 筹备中 |

### 人：餐饮门店员工全周期决策流程

👉 [在线查看](https://open.umetea.ai/employee-lifecycle/)

一张把“门店里的人”从招进来到离开、再到下一次招聘串起来的决策地图。15 个阶段，每个阶段是一张带“是 / 否”分支的流程图，每一步都写清楚谁来做、要准备什么、有哪些规定。

它同时写给两类读者：

1. **人**：店长、区域经理、HR、老板
2. **AI agent**：可以直接读取结构化的流程数据（[`flow.js`](employee-lifecycle/flow.js)）

![15 个阶段的闭环图](assets/hero-zh.png)

#### 它能帮上什么忙

| | |
|---|---|
| **管理者** | 从更高的维度看人在门店的完整生命周期：每个环节归谁、在哪里卡住，一张图看清。 |
| **AI agent** | 每个节点都有类型、负责人、材料、规则和下一步。agent 知道自己在哪一步、该做什么、什么时候交给人。 |
| **培训** | 新店长、新主管的上手地图，比翻员工手册快。 |
| **合规** | I-9、工资通知、餐休、加班、小费池、工伤记录、最终工资时限、WARN 等法定动作挂在具体节点上。 |
| **改进** | 流程是闭环：离职原因回到对应阶段，帮你找到瓶颈和流失风险点。 |
| **开放** | 其他品牌可以 fork 改成自己的版本；做排班、HR、薪资系统的团队可以把每个节点当成功能需求。 |

![它能帮上什么忙](assets/cards-zh.png)

> 行业通用版，以美国连锁餐饮门店为背景，未结合任何具体公司的门店、系统或制度。法规只作提醒，各州、市规定不同，落地前要逐条核对当地现行规定；不构成法律意见。

### 场：餐饮门店全周期决策流程

👉 [在线查看](https://open.umetea.ai/store-lifecycle/)

从“公司想开一家店”到“店开起来、复盘、再决定开下一家”：开店需求、找铺位、铺位评估、LOI 与租约、签约交接、设计、政府审批、招标采购、施工与设备、证照与账号、招聘培训、物料与营销、试营业、开业交接、开业后复盘，共 15 个阶段。

- 每个节点除了负责人、材料和规定，还标了**产出文档**、**AI agent 能做什么**，以及**必须由人批准**的四类事：签租约、花钱、对外发送、改开业日。
- 签约后的部分对齐一份 **27 条任务的参考模板**（带工期、前置和审批类型），签约到开业约 180 天，关键路径一目了然。
- 数据：[`store-lifecycle/flow.js`](store-lifecycle/flow.js)（中文）、[`flow.en.js`](store-lifecycle/flow.en.js)（英文）

![门店全周期](assets/store-zh.png)

### 数据格式

每个阶段是一组节点，每个节点是一个数组：

```js
[id, 类型, 标题, 负责人, 要准备的东西[], 要点与规定[], 下一步[[目标id, 线上文字]]]
// 类型：s 步骤，d 判断，e 结束，x 跳到另一个阶段（id 写成 x_阶段id）
```

每篇的中文数据在 `<slug>/flow.js`，英文在 `<slug>/flow.en.js`，两者的节点 id 和结构完全一致。门店全周期的节点多一个可选的第 8 项 `ext`：`{t: 模板任务键[], ai: AI 怎么介入, out: 产出[], ok: 必须人批准的类型}`。

---

<a id="english"></a>

## English

As we build our store operations system, we de-identify the processes, methods and data we develop along the way, removing anything that could identify a company, store, employee or customer, organize them into five business domains (**People, Product, Place, Operations, Business**), and share them here for others in the industry to use and build on.

![openretail](assets/home-en.png)

### Five business domains

The project is organized into the five business domains of running stores, filled in one by one:

| Domain | Scope | Published |
|---|---|---|
| **People** 人 | Employees, franchisees / partners, trainers, customers, supplier staff | [Employee lifecycle](https://open.umetea.ai/en/employee-lifecycle/) |
| **Product** 货 | Products / menu, recipes / ingredients, supplies / packaging, equipment / consumables, inventory / purchasing | In preparation |
| **Place** 场 | Stores / sites, regions / trade areas, property / landlords, space / layout, equipment / facilities | [Store lifecycle](https://open.umetea.ai/en/store-lifecycle/) |
| **Operations** 运营 | Tasks / work orders, checks / audits, repairs / maintenance, incidents / exceptions, scheduling / attendance | In preparation |
| **Business** 经营 | Sales / revenue, cost / expenses, profit / budget, marketing / growth, data analysis | In preparation |

### People: Restaurant Employee Lifecycle Decision Flow

👉 [View online](https://open.umetea.ai/en/employee-lifecycle/)

A decision map that connects the people in a store from hiring to leaving and on to the next hire. 15 phases, each a flowchart with yes / no branches; every step says who does it, what to prepare and which rules apply.

It is written for two kinds of readers at once:

1. **People**: store managers, district managers, HR, owners
2. **AI agents**: they can read the structured flow data directly ([`flow.en.js`](employee-lifecycle/flow.en.js))

![Loop diagram of the 15 phases](assets/hero-en.png)

#### How it helps

| | |
|---|---|
| **Managers** | See the full employee lifecycle from above: who owns each step and where things stall, on one map. |
| **AI agents** | Every node has a type, owner, inputs, rules and next steps, so an agent knows where it is, what to do and when to hand off to a person. |
| **Training** | An onboarding map for new store managers and supervisors, faster than the handbook. |
| **Compliance** | I-9, wage notices, meal breaks, overtime, tip pools, injury logs, final pay deadlines and WARN sit on specific nodes. |
| **Improvement** | The flow is a closed loop: exit reasons route back to their phase, helping you find bottlenecks and turnover risk. |
| **Open** | Other brands can fork and adapt it; teams building scheduling, HR or payroll software can treat each node as a feature requirement. |

![How it helps](assets/cards-en.png)

> Industry-generic edition set in US chain restaurants, not based on any specific company's stores, systems or policies. Legal notes are reminders only; rules differ by state and city, so check each against current local law. Not legal advice.

### Place: Restaurant Store Lifecycle Decision Flow

👉 [View online](https://open.umetea.ai/en/store-lifecycle/)

From "the company wants a new store" to "the store is open, reviewed, and we decide on the next one": expansion demand, site sourcing, site evaluation, LOI and lease, handover, design, permits, bidding, construction and equipment, licenses and accounts, hiring and training, supplies and marketing, soft opening, grand opening and post-opening review. 15 phases.

- Besides owner, inputs and rules, each node marks its **outputs**, **what an AI agent can do**, and the four things that **always need a person's approval**: signing the lease, spending money, sending anything outside, and changing the opening date.
- The post-signing part maps to a **27-task reference template** with durations, dependencies and approval types: about 180 days from signing to opening, with the critical path visible.
- Data: [`store-lifecycle/flow.en.js`](store-lifecycle/flow.en.js) (English), [`flow.js`](store-lifecycle/flow.js) (Chinese)

![Store lifecycle](assets/store-en.png)

### Data format

Each phase is a list of nodes; each node is an array:

```js
[id, type, title, owner, toPrepare[], keyPoints[], next[[targetId, edgeLabel]]]
// type: s step, d decision, e end, x jump to another phase (id written as x_phaseId)
```

Chinese data is in `<slug>/flow.js` and English in `<slug>/flow.en.js`, with identical node ids and structure. Store lifecycle nodes add an optional 8th item `ext`: `{t: template task keys[], ai: how AI helps, out: outputs[], ok: approval type}`.

---

## License · 许可

- Content · 内容：[CC BY 4.0](LICENSE-CONTENT.md)
- Code · 代码：[MIT](LICENSE)

Issues and pull requests are welcome. · 欢迎提 issue 和 PR。
