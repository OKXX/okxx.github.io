import { profile } from './config'
const source = profile.github + '/okxx.github.io'
export const sections = {
  about: ['About Me', '关于我'],
  works: ['Selected Works', '精选作品'],
  tech: ['Technology Universe', '技术宇宙'],
  lab: ['Digital Lab', '数字实验室'],
  beyond: ['Beyond Technology', '技术之外'],
  activity: ['GitHub Activity', 'GitHub 动态'],
}
export const text = {
  lead: [
    'I’m OKXX. I build software and explore how machines learn, how systems connect and how code becomes light.',
    '我是 OKXX。我写软件，也好奇机器如何学习，系统如何协作，代码又如何变成光。',
  ],
  detail: [
    'My starting point is Java and Linux. In my homelab I explore self-hosting. In the browser I use the same habit of taking things apart to experiment with artificial intelligence and creative coding.',
    '我从 Java 与 Linux 出发，在家庭实验室探索自托管，也在浏览器里拆解算法，用人工智能和创意编程做实验。',
  ],
  visit: ['Experience', '在线体验'],
  source: ['Source', '源码'],
  next: ['Next work', '下一个作品'],
  prev: ['Previous work', '上一个作品'],
  related: ['Connected to', '关联技术'],
  top: ['Back to top', '回到顶部'],
  snapshot: ['Saved snapshot', '静态快照'],
  live: ['Public repositories', '公开仓库'],
  cached: ['Cached repositories', '缓存仓库'],
  stars: ['stars', '星标'],
  phase: ['Phase', '相位'],
  k: ['Neighbors', '邻居数'],
  kind: ['Personal site', '个人主页'],
  study: ['Lab study', '实验室作品'],
  open: ['Open sculpture', '打开雕塑'],
  shift: ['Reseed samples', '重排样本'],
}
export const works = [
  {
    name: 'Beyond the Code',
    desc: [
      'A spatial homepage. Follow a cloud of particles as it gathers into a wordmark and unfolds into three sculptures.',
      '一座空间化主页。粒子聚为字标，再展开成三种雕塑。',
    ],
    stack: 'TypeScript · Three.js · GLSL',
    url: '#home',
    source,
  },
  {
    name: 'Phase Portrait',
    desc: [
      'Two oscillations trace one continuous line. Shift their phase to see a ribbon twist into a woven surface.',
      '两个振动描出一条连续的曲线。改变相位，看光带如何交织成面。',
    ],
    stack: 'Canvas 2D · TypeScript',
    url: '#phase',
    source: source + '/blob/master/src/lab/phase.ts',
  },
  {
    name: 'Decision Field',
    desc: [
      'An interactive map of a classifier. Watch the boundary between two classes shift as more neighbors get a vote.',
      '一幅分类器的交互地图。增加参与投票的邻居数，观察两类样本之间的边界移动。',
    ],
    stack: 'k-NN · Canvas 2D · TypeScript',
    url: '#field',
    source: source + '/blob/master/src/lab/field.ts',
  },
]
export const tech = [
  {
    name: 'Java',
    x: 22,
    y: 20,
    desc: [
      'The language behind the application layer, from data models to concurrent tasks.',
      '从数据模型到并发任务，Java 构成了应用层的基础。',
    ],
  },
  {
    name: 'Spring Boot',
    x: 49,
    y: 42,
    desc: [
      'Connects Java services to the web through HTTP endpoints and packages them for deployment.',
      '通过 HTTP 接口将 Java 服务接入网络，并打包为可部署的应用。',
    ],
  },
  {
    name: 'AI',
    x: 79,
    y: 15,
    desc: [
      'A model can run behind an API or directly in a browser, like the classifier in the lab.',
      '模型可以在接口后端运行，也可以像实验室的分类器一样在浏览器中运行。',
    ],
  },
  {
    name: 'Docker',
    x: 20,
    y: 66,
    desc: [
      'Containers keep applications and their runtime dependencies together across Linux hosts.',
      '容器把应用和运行依赖装在一起，便于在不同 Linux 主机上部署。',
    ],
  },
  {
    name: 'Linux',
    x: 52,
    y: 85,
    desc: [
      'Processes, networks and filesystems form the foundation of a self-hosted service.',
      '进程、网络与文件系统构成自托管服务的基础。',
    ],
  },
  {
    name: 'Web Development',
    x: 80,
    y: 62,
    desc: [
      'Browser APIs turn data from services and models into interfaces, sound and real-time graphics.',
      '浏览器 API 将服务和模型的数据转化为界面、声音与实时图形。',
    ],
  },
]
export const edges = [
  [0, 1],
  [0, 3],
  [1, 2],
  [1, 3],
  [1, 5],
  [2, 5],
  [3, 4],
  [4, 1],
]
export const interests = [
  {
    name: 'Hi-Fi',
    idea: 'Sound',
    desc: ['The silence between two sounds.', '听见两个声音之间的留白。'],
  },
  {
    name: 'Photography',
    idea: 'Light',
    desc: ['A frame changes with a single shadow.', '一道阴影，改变整个画面。'],
  },
  {
    name: 'Psychology',
    idea: 'Mind',
    desc: ['Where attention goes, perception follows.', '注意力改变了我们感知世界的方式。'],
  },
  {
    name: 'Fitness',
    idea: 'Discipline',
    desc: ['Small repetitions, measured over time.', '在时间里，积累每一次重复。'],
  },
]
export const snapshot = [
  { name: 'okxx.github.io', fork: false, stargazers_count: 0 },
  { name: 'jiangshan-map', fork: true, stargazers_count: 0 },
  { name: 'pelican-6000-pure-code', fork: true, stargazers_count: 0 },
  { name: 'pelican-test', fork: true, stargazers_count: 0 },
  { name: 'okxx', fork: false, stargazers_count: 4 },
]
