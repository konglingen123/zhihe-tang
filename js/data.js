// ===================================================
// 致和堂中医诊所 - 数据层
// ===================================================

const CLINIC_DATA = {

  // 医师数据
  doctors: [
    {
      id: 1,
      name: '曾东萌',
      title: '主任医师',
      dept: 'internal',
      deptName: '中医内科',
      specialty: '慢性胃炎、胃溃疡、失眠、焦虑抑郁、慢性肝病、脂肪肝等内科杂病',
      bio: '中医世家传人，从事中医临床40余年，师从国医大师路志正教授，擅用经方治疗各种疑难杂症。',
      schedule: ['周一', '周三', '周五'],
      avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80',
      status: 'active'
    },
    {
      id: 2,
      name: '张敏华',
      title: '副主任医师',
      dept: 'acupuncture',
      deptName: '针灸推拿科',
      specialty: '颈椎病、腰椎间盘突出、面瘫、中风后遗症、偏头痛、运动损伤',
      bio: '北京中医药大学针灸推拿学硕士，原北京中医医院针灸科骨干，专注针药结合治疗疼痛类疾病20余年。',
      schedule: ['周二', '周四', '周六'],
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80',
      status: 'active'
    },
    {
      id: 3,
      name: '王建华',
      title: '主任医师',
      dept: 'bone',
      deptName: '骨伤科',
      specialty: '骨折脱位、骨关节炎、骨质疏松症、运动系统慢性损伤',
      bio: '中华中医药学会骨伤分会委员，原中日友好医院骨科主任医师，中西医结合治疗骨伤疾病30余年。',
      schedule: ['周一', '周二', '周四', '周五'],
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80',
      status: 'active'
    },
    {
      id: 4,
      name: '陈晓燕',
      title: '主治医师',
      dept: 'women',
      deptName: '中医妇科',
      specialty: '月经不调、痛经、子宫肌瘤、卵巢囊肿、更年期综合征、不孕不育',
      bio: '师从全国名老中医柴岩松教授，专注妇科疾病的中医药调理，擅长孕前调理及产后恢复。',
      schedule: ['周三', '周五', '周六', '周日'],
      avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80',
      status: 'active'
    },
    {
      id: 5,
      name: '赵文博',
      title: '主治医师',
      dept: 'internal',
      deptName: '中医内科',
      specialty: '糖尿病及并发症、高血压、痛风、慢性支气管炎、亚健康调理',
      bio: '中医学博士，研究方向为代谢性疾病的中医药干预，曾参与多项国家级科研课题。',
      schedule: ['周二', '周三', '周五'],
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80',
      status: 'active'
    },
    {
      id: 6,
      name: '孙丽华',
      title: '副主任医师',
      dept: 'derma',
      deptName: '皮肤科',
      specialty: '湿疹、皮炎、荨麻疹、银屑病、痤疮、黄褐斑、脱发',
      bio: '中国中西医结合学会皮肤科专业委员会委员，擅长中医外治法结合内服治疗各类皮肤顽疾。',
      schedule: ['周一', '周四', '周六'],
      avatar: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&q=80',
      status: 'active'
    },
    {
      id: 7,
      name: '刘建国',
      title: '主治医师',
      dept: 'acupuncture',
      deptName: '针灸推拿科',
      specialty: '小儿推拿、近视防控、消化不良、夜啼、免疫力低下',
      bio: '从事中医儿科推拿工作15年，曾于北京儿童医院进修学习，擅长用柔和手法调理小儿体质。',
      schedule: ['周一', '周三', '周五', '周六'],
      avatar: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80',
      status: 'active'
    },
    {
      id: 8,
      name: '周桂兰',
      title: '主任医师',
      dept: 'women',
      deptName: '中医妇科',
      specialty: '妇科肿瘤辅助治疗、子宫内膜异位症、多囊卵巢综合征、习惯性流产',
      bio: '全国老中医药专家学术经验继承人，从事中医妇科临床35年，在妇科肿瘤中医辅助治疗方面有独到见解。',
      schedule: ['周二', '周四', '周日'],
      avatar: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&q=80',
      status: 'active'
    }
  ],

  // 诊疗服务
  services: [
    {
      id: 1,
      name: '中医内科',
      dept: 'internal',
      category: 'internal',
      desc: '运用中医辨证论治体系，治疗慢性胃炎、失眠、焦虑、肝炎、高血压、糖尿病等内科常见病及疑难杂症。',
      tags: ['慢性病', '亚健康', '调理'],
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80',
      popular: true
    },
    {
      id: 2,
      name: '针灸推拿',
      dept: 'acupuncture',
      category: 'acupuncture',
      desc: '针药结合，治疗颈椎病、腰椎间盘突出、面瘫、中风后遗症、偏头痛、减肥美容等。',
      tags: ['疼痛', '康复', '慢病调理'],
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&q=80',
      popular: true
    },
    {
      id: 3,
      name: '骨伤科',
      dept: 'bone',
      category: 'bone',
      desc: '中西医结合治疗骨折、关节损伤、骨关节炎、骨质疏松，以及运动系统慢性疼痛疾病。',
      tags: ['跌打损伤', '骨病', '运动损伤'],
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
      popular: false
    },
    {
      id: 4,
      name: '中医妇科',
      dept: 'women',
      category: 'women',
      desc: '月经不调、痛经、子宫肌瘤、不孕不育、更年期综合征等妇科疾病的中医药系统调理。',
      tags: ['妇科', '孕育', '调经'],
      image: 'https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=600&q=80',
      popular: true
    },
    {
      id: 5,
      name: '皮肤科',
      dept: 'derma',
      category: 'derma',
      desc: '湿疹、皮炎、荨麻疹、银屑病、痤疮、黄褐斑、脱发等常见及顽固性皮肤疾病的中医内外兼治。',
      tags: ['皮肤病', '美容', '过敏'],
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80',
      popular: false
    },
    {
      id: 6,
      name: '小儿推拿',
      dept: 'acupuncture',
      category: 'acupuncture',
      desc: '适合0-12岁儿童，通过特定穴位推拿手法，调理脾胃、增强体质、治疗常见儿科疾病。',
      tags: ['儿童', '推拿', '增强体质'],
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80',
      popular: true
    },
    {
      id: 7,
      name: '体质辨识与调理',
      dept: 'internal',
      category: 'internal',
      desc: '运用中医体质学说，为亚健康人群制定个性化养生调理方案，未病先防，延年益寿。',
      tags: ['体质', '养生', '亚健康'],
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80',
      popular: false
    },
    {
      id: 8,
      name: '中医肿瘤辅助',
      dept: 'internal',
      category: 'internal',
      desc: '配合放化疗，减轻毒副作用，增强机体免疫，改善生活质量，提高肿瘤患者生存期。',
      tags: ['肿瘤', '辅助治疗', '康复'],
      image: 'https://images.unsplash.com/photo-1579165466741-7f35a4755657?w=600&q=80',
      popular: false
    },
    {
      id: 9,
      name: '中医减肥',
      dept: 'internal',
      category: 'internal',
      desc: '通过中药内服、针灸埋线、拔罐等综合手段，调节内分泌，安全健康减重，不易反弹。',
      tags: ['减肥', '内分泌', '塑形'],
      image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&q=80',
      popular: true
    }
  ],

  // 患者评价
  testimonials: [
    {
      id: 1,
      name: '王女士',
      age: 42,
      condition: '月经不调',
      text: '困扰了我三年的月经不调，在陈医生这里调理了三个月就好了，气色也好了很多，真的很感谢！',
      rating: 5,
      date: '2024-10-15'
    },
    {
      id: 2,
      name: '张先生',
      age: 55,
      condition: '腰椎间盘突出',
      text: '腰疼了十年，做了手术还是复发。张医生的针灸推拿配合中药，三个疗程下来基本不疼了，生活质量提高很多。',
      rating: 5,
      date: '2024-10-08'
    },
    {
      id: 3,
      name: '李先生',
      age: 38,
      condition: '慢性胃炎',
      text: '工作压力大经常胃疼，吃西药只能暂时缓解。在李主任这里吃了两个月的中药，现在基本好了，饮食也正常了。',
      rating: 5,
      date: '2024-09-22'
    },
    {
      id: 4,
      name: '赵女士',
      age: 35,
      condition: '备孕调理',
      text: '备孕一年多没动静，听朋友推荐来找周医生调理了四个月，现在已经怀孕三个月了，真的非常专业！',
      rating: 5,
      date: '2024-09-15'
    },
    {
      id: 5,
      name: '陈先生',
      age: 62,
      condition: '高血压、糖尿病',
      text: '赵医生很有耐心，每次问诊都很仔细。现在血压血糖都控制得很好，药也减量了，中医真的很神奇。',
      rating: 5,
      date: '2024-08-30'
    },
    {
      id: 6,
      name: '刘女士',
      age: 28,
      condition: '湿疹',
      text: '孩子得了湿疹看了很多地方都没好，孙医生的外洗方特别有效，两周就好了，而且没有复发，推荐！',
      rating: 5,
      date: '2024-08-18'
    }
  ],

  // 预约记录（演示数据）
  appointments: [
    { id: 1, name: '张三', phone: '138****1234', dept: 'internal', deptName: '中医内科', doctor: '曾东萌', date: '2024-12-18', time: '09:00', status: 'confirmed', symptom: '失眠多梦两周' },
    { id: 2, name: '李四', phone: '139****5678', dept: 'acupuncture', deptName: '针灸推拿', doctor: '张敏华', date: '2024-12-18', time: '10:00', status: 'pending', symptom: '颈椎不适' },
    { id: 3, name: '王五', phone: '136****9012', dept: 'bone', deptName: '骨伤科', doctor: '王建华', date: '2024-12-18', time: '11:00', status: 'completed', symptom: '膝关节疼痛' },
    { id: 4, name: '赵六', phone: '135****3456', dept: 'women', deptName: '中医妇科', doctor: '陈晓燕', date: '2024-12-18', time: '14:00', status: 'confirmed', symptom: '月经不调' },
    { id: 5, name: '孙七', phone: '137****7890', dept: 'internal', deptName: '中医内科', doctor: '赵文博', date: '2024-12-18', time: '15:00', status: 'pending', symptom: '体检血糖偏高' },
    { id: 6, name: '周八', phone: '158****2345', dept: 'derma', deptName: '皮肤科', doctor: '孙丽华', date: '2024-12-17', time: '09:00', status: 'completed', symptom: '面部痤疮' },
    { id: 7, name: '吴九', phone: '159****6789', dept: 'acupuncture', deptName: '针灸推拿', doctor: '刘建国', date: '2024-12-17', time: '10:00', status: 'cancelled', symptom: '小儿积食' },
    { id: 8, name: '郑十', phone: '186****0123', dept: 'women', deptName: '中医妇科', doctor: '周桂兰', date: '2024-12-17', time: '11:00', status: 'confirmed', symptom: '备孕调理' },
  ],

  // 统计数据
  stats: {
    todayBookings: 5,
    todayPatients: 8,
    monthRevenue: 128600,
    rating: '98%',
    weekPatients: 42,
    monthPrescriptions: 186,
  },

  // 科室配置
  depts: [
    { id: 'internal', name: '中医内科' },
    { id: 'acupuncture', name: '针灸推拿科' },
    { id: 'bone', name: '骨伤科' },
    { id: 'derma', name: '皮肤科' },
    { id: 'women', name: '妇科' },
  ],

  // 预约趋势（模拟数据）
  trendData: {
    labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    bookings: [8, 12, 10, 15, 14, 22, 18],
    patients: [10, 15, 13, 19, 17, 28, 22]
  },

  // 科室分布
  deptDistribution: [
    { name: '中医内科', value: 35 },
    { name: '针灸推拿', value: 28 },
    { name: '骨伤科', value: 15 },
    { name: '妇科', value: 14 },
    { name: '皮肤科', value: 8 }
  ]
};

// 暴露到全局
window.CLINIC_DATA = CLINIC_DATA;
