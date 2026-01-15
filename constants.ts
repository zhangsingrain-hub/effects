
import { Chapter, CourseMetadata } from './types';

export const COURSE_INFO: CourseMetadata = {
  name: "数字特效合成",
  code: "d021181",
  credits: 3,
  totalHours: 48,
  labHours: 16,
  prerequisites: ["视觉叙事", "三维设计基础", "数字摄影"],
  category: "专业技能课",
  semester: "第五学期 (大三上)",
  targetMajor: "数字媒体艺术"
};

export const SYLLABUS: Chapter[] = [
  {
    id: 1,
    title: "After Effects 入门知识",
    content: ["AE 工作界面", "软件基础知识", "文字格式及视频输出"],
    requirements: "掌握 AE 界面及基础知识，能熟练运用基本工具进行简单操作。",
    focus: "AE 软件内基本工具的使用",
    difficulty: "熟练运用软件内基本工具",
    theoryHours: 4,
    labHours: 0
  },
  {
    id: 2,
    title: "图层的应用",
    content: ["图层概念", "基本操作", "5 个基本变化属性", "关键帧动画"],
    requirements: "掌握图层基本操作，熟知命令和快捷键，熟练掌握 5 个基本属性和关键帧。",
    focus: "图层基本操作",
    difficulty: "熟记 5 个基本属性命令快捷键",
    theoryHours: 4,
    labHours: 0
  },
  {
    id: 3,
    title: "制作蒙版动画",
    content: ["了解蒙版", "设置蒙版", "蒙版基本操作与运用", "蒙版与遮罩区别"],
    requirements: "初步了解蒙版，掌握设置方法，熟悉基本操作并进行实例练习。",
    focus: "掌握蒙版设置方法",
    difficulty: "熟练运用蒙版、区分蒙版与遮罩",
    theoryHours: 4,
    labHours: 0
  },
  {
    id: 4,
    title: "应用时间轴制作特效",
    content: ["时间轴概念", "重置时间方法", "关键帧基本操作", "了解 Graph Editor"],
    requirements: "了解时间轴基本操作及时间重置，理解关键帧概念，会用 Graph Editor 调速。",
    focus: "时间轴的基本操作",
    difficulty: "使用 Graph Editor 来调整动画",
    theoryHours: 4,
    labHours: 0
  },
  {
    id: 5,
    title: "创建文字和 Paint 绘图",
    content: ["文字创建方法", "文字特效应用", "Paint 绘图"],
    requirements: "掌握创建文字的方法，会用文字特效，利用绘图制造文字特效。",
    focus: "创建文字特效",
    difficulty: "灵活运用文字特效制作文字动画",
    theoryHours: 4,
    labHours: 0
  },
  {
    id: 6,
    title: "应用滤镜制作特效",
    content: ["了解滤镜", "模糊/锐化/颜色修正", "扭曲/噪波/仿真/风格化"],
    requirements: "初步了解滤镜操作方法及效果，运用滤镜制作影视实例。",
    focus: "熟悉滤镜的操作方法及效果",
    difficulty: "各种特效的灵活运用",
    theoryHours: 4,
    labHours: 0
  },
  {
    id: 7,
    title: "抠像技术",
    content: ["抠像效果制作", "外挂抠像制作"],
    requirements: "熟练掌握抠像特效工具，学会制作外挂抠像效果。",
    focus: "对视频进行抠像",
    difficulty: "运用各种键控特效对视频进行抠像",
    theoryHours: 2,
    labHours: 0
  },
  {
    id: 8,
    title: "声音特效、渲染与输出",
    content: ["声音导入", "声音特效面板", "渲染与输出操作"],
    requirements: "掌握声音特效添加，熟练渲染与输出基本操作，理解视频质量参数。",
    focus: "渲染与输出基本操作",
    difficulty: "熟知影片质量各种调整参数",
    theoryHours: 2,
    labHours: 0
  },
  {
    id: 9,
    title: "制作三维合成特效",
    content: ["三维合成方法", "灯光和摄影机运用", "参数设置"],
    requirements: "熟练运用三维合成特效制作三维空间动感画面。",
    focus: "运用摄像机、灯光制作三维空间画面",
    difficulty: "灯光和摄影机的设置",
    theoryHours: 4,
    labHours: 0
  },
  {
    id: 10,
    title: "影片合成与特效制作 (实操)",
    content: ["抠像与特效制作综合", "影片合成与剪辑", "后期调色输出"],
    requirements: "综合运用特效合成技巧制作实际案例。",
    focus: "综合运用 AE 制作影片特效合成",
    difficulty: "抠像与调色的设置",
    theoryHours: 0,
    labHours: 16
  }
];
